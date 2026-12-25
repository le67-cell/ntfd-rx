(() => {
  'use strict';

  const APP_VERSION = 'v1.0.4';
  // Bopomofo letters & tone marks (avoid interrupting active Zhuyin input on iOS Safari)
  const BOPOMOFO_RE = /[\u3105-\u312F\u31A0-\u31BF\u02D9\u02CA\u02C7\u02CB]/;

  const STORAGE_KEYS = {
    THEME: 'ntfd_emt_theme',
    FAST_MODE: 'ntfd_emt_fast_mode',
    ROLE: 'ntfd_emt_role',
    ENTRY: 'ntfd_emt_entry_mode',
    LOGS: 'ntfd_emt_dose_logs',
    CASE_NOTE: 'ntfd_emt_case_note'
  };

  const ROUTE_LABELS = {
    IV: 'IV 靜脈',
    IM: 'IM 肌注',
    SL: 'SL 舌下',
    PO: 'PO 口服',
    INH: 'MDI 噴霧',
    NEB: 'NEB 氣霧'
  };

  const state = {
    data: null,
    drugsById: new Map(),
    categoriesById: new Map(),
    complaintsById: new Map(),

    theme: loadString(STORAGE_KEYS.THEME, 'light'),
    fastMode: loadBool(STORAGE_KEYS.FAST_MODE, false),
    roleFilter: loadString(STORAGE_KEYS.ROLE, 'all'),
    entryMode: loadString(STORAGE_KEYS.ENTRY, 'complaints'),
    activeCategory: 'all',
    searchQuery: '',

    // View router: { name: 'home' | 'complaint' | 'drug' | 'log' | 'about', id?: string }
    view: { name: 'home' },
    returnView: { name: 'home' },
    confirmedContraIds: new Set(),

    // Weight inputs remembered per drug during session
    weightInputs: {},

    // Handover logs
    logs: loadJSON(STORAGE_KEYS.LOGS, []),
    caseNote: loadString(STORAGE_KEYS.CASE_NOTE, ''),
    confirmingClear: false,

    // Offline status
    swReady: false
  };

  // DOM refs
  const mainEl = document.getElementById('mainContent');
  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const modeToggleBtn = document.getElementById('modeToggleBtn');
  const modeToggleLabel = document.getElementById('modeToggleLabel');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeToggleIcon = document.getElementById('themeToggleIcon');
  const offlineDot = document.getElementById('offlineDot');
  const offlineStatusText = document.getElementById('offlineStatusText');
  const logBadge = document.getElementById('logBadge');
  const navBtns = Array.from(document.querySelectorAll('.nav-btn'));

  // Photo modal refs
  const photoModal = document.getElementById('photoModal');
  const photoModalTitle = document.getElementById('photoModalTitle');
  const photoModalImg = document.getElementById('photoModalImg');
  const photoModalCaption = document.getElementById('photoModalCaption');
  const closePhotoModalBtn = document.getElementById('closePhotoModalBtn');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Storage & Utility Helpers
     ------------------------------------------------------------------------ */
  function loadString(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch {
      return fallback;
    }
  }

  function loadBool(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      if (val === null) return fallback;
      return val === 'true';
    } catch {
      return fallback;
    }
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore quota/private-mode storage failure
    }
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Highlight numbers, units, and critical clinical keywords inside prose
  function highlightClinical(text) {
    const safe = esc(text);
    return safe.replace(
      /(\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*(?:mg\/kg|mg\/dl|mmHg|L\/min|mg|mcg|mL|ml|cc|分鐘|小時|顆|支|次|滴|下|歲|kg|%)|[<>≧≥]\s*\d+(?:\.\d+)?\s*(?:mg\/dl|mmHg|次\/分鐘|歲|kg|%)?|MD\s*線上確認指導|MD|DAI|靜脈推注|肌肉注射|舌下|咬碎|抽搐|哮鳴聲|喘鳴聲|休克|低血壓|腦傷|心搏過速|心跳過速)/g,
      '<span class="hl-num">$1</span>'
    );
  }

  function formatTime(ts) {
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  }

  function formatElapsed(ms) {
    const secTotal = Math.max(0, Math.floor(ms / 1000));
    const hrs = Math.floor(secTotal / 3600);
    const mins = Math.floor((secTotal % 3600) / 60);
    const secs = secTotal % 60;
    if (hrs > 0) {
      return `${hrs}時${String(mins).padStart(2, '0')}分`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function formatNum(num, decimals) {
    const factor = Math.pow(10, decimals);
    const rounded = Math.round(num * factor) / factor;
    return Number(rounded.toFixed(decimals)).toString();
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Theme, Mode, and Offline Status
     ------------------------------------------------------------------------ */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.theme === 'dark' ? '#070B10' : '#0F172A');
    }
    themeToggleBtn.setAttribute(
      'aria-label',
      state.theme === 'dark' ? '切換為日間模式' : '切換為夜間深色模式'
    );
    themeToggleIcon.innerHTML = state.theme === 'dark'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  }

  function applyModeButton() {
    modeToggleBtn.classList.toggle('is-fast', state.fastMode);
    modeToggleBtn.setAttribute('aria-pressed', String(state.fastMode));
    modeToggleLabel.textContent = state.fastMode ? '快速模式' : '檢核模式';
  }

  function updateOfflineStatus() {
    offlineDot.classList.remove('is-ready', 'is-offline');
    if (location.protocol === 'file:') {
      offlineStatusText.textContent = `${APP_VERSION}・本機預覽`;
      return;
    }
    const isOnline = navigator.onLine;
    if (!isOnline) {
      offlineDot.classList.add('is-offline');
      offlineStatusText.textContent = state.swReady
        ? `${APP_VERSION}・離線運行中`
        : `${APP_VERSION}・目前離線`;
    } else if (state.swReady) {
      offlineDot.classList.add('is-ready');
      offlineStatusText.textContent = `${APP_VERSION}・離線就緒`;
    } else {
      offlineStatusText.textContent = `${APP_VERSION}・線上模式`;
    }
  }

  function updateLogBadge() {
    const count = state.logs.length;
    if (count > 0) {
      logBadge.textContent = count > 99 ? '99+' : String(count);
      logBadge.hidden = false;
    } else {
      logBadge.textContent = '';
      logBadge.hidden = true;
    }
  }

  function updateBottomNav() {
    const activeTab =
      state.view.name === 'log' ? 'log' :
      state.view.name === 'about' ? 'about' : 'home';
    navBtns.forEach((btn) => {
      const isActive = btn.dataset.nav === activeTab;
      btn.classList.toggle('is-active', isActive);
      if (isActive) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Filtering & Role Helpers
     ------------------------------------------------------------------------ */
  function matchesRole(drug, role) {
    if (role === 'all') return true;
    if (role === 't2') return drug.roles.t2 !== 'none';
    if (role === 'tp') return drug.roles.tp === 'allowed';
    if (role === 'tps') return drug.roles.tps === 'allowed';
    return true;
  }

  function matchesSearch(drug, query) {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const tokens = q.split(/\s+/).filter(Boolean);
    const haystack = [
      drug.code,
      drug.names.en,
      drug.names.altEn,
      drug.names.zh,
      drug.purpose,
      drug.indicationShort,
      drug.route,
      drug.routeTag,
      ...(drug.keywords || []),
      ...(drug.assessment || []),
      ...(drug.contraindications || [])
    ].join(' ').toLowerCase();
    return tokens.every((t) => haystack.includes(t));
  }

  function getFilteredDrugs({ category = 'all', query = '' } = {}) {
    return state.data.drugs.filter((drug) => {
      if (!matchesRole(drug, state.roleFilter)) return false;
      if (category !== 'all' && drug.category !== category) return false;
      if (query && !matchesSearch(drug, query)) return false;
      return true;
    });
  }

  function renderRoleBadges(roles) {
    const parts = [];
    if (roles.t2 === 'assist') {
      parts.push('<span class="badge badge-role-assist">T2 協助</span>');
    } else if (roles.t2 === 'allowed') {
      parts.push('<span class="badge badge-role-on">T2</span>');
    } else {
      parts.push('<span class="badge badge-role-off" aria-label="T2 不可用">T2</span>');
    }

    parts.push(
      roles.tp === 'allowed'
        ? '<span class="badge badge-role-on">TP</span>'
        : '<span class="badge badge-role-off" aria-label="TP 不可用">TP</span>'
    );

    parts.push(
      roles.tps === 'allowed'
        ? '<span class="badge badge-role-on">TPS</span>'
        : '<span class="badge badge-role-off" aria-label="TPS 不可用">TPS</span>'
    );
    return parts.join('');
  }

  function getDrugLogs(drugId) {
    return state.logs.filter((entry) => entry.drugId === drugId);
  }

  function getSiblingDrug(drug) {
    if (!drug.duplicateGroup) return null;
    return state.data.drugs.find(
      (d) => d.duplicateGroup === drug.duplicateGroup && d.id !== drug.id
    ) || null;
  }

  /* ------------------------------------------------------------------------
     Router
     ------------------------------------------------------------------------ */
  function parseHash() {
    const raw = (location.hash || '#home').replace(/^#/, '');
    const [route, id] = raw.split('/');
    if (route === 'complaint' && id && state.complaintsById.has(id)) {
      return { name: 'complaint', id };
    }
    if (route === 'drug' && id && state.drugsById.has(id)) {
      return { name: 'drug', id };
    }
    if (route === 'log') return { name: 'log' };
    if (route === 'about') return { name: 'about' };
    return { name: 'home' };
  }

  function navigate(viewObj, { recordReturn = false } = {}) {
    if (recordReturn && (state.view.name === 'home' || state.view.name === 'complaint')) {
      state.returnView = { ...state.view };
    }
    if (viewObj.name === 'drug' && viewObj.id !== state.view.id) {
      // Reset gate confirmation whenever entering a drug page anew
      state.confirmedContraIds.delete(viewObj.id);
    }
    state.confirmingClear = false;
    state.view = viewObj;

    const targetHash = viewObj.id ? `#${viewObj.name}/${viewObj.id}` : `#${viewObj.name}`;
    if (location.hash !== targetHash) {
      try {
        history.pushState(null, '', targetHash);
      } catch {
        location.hash = targetHash;
      }
    }
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ------------------------------------------------------------------------
     Render Views
     ------------------------------------------------------------------------ */
  function render() {
    if (!state.data) return;
    updateBottomNav();
    updateLogBadge();

    switch (state.view.name) {
      case 'complaint':
        renderComplaintView(state.view.id);
        break;
      case 'drug':
        renderDrugDetailView(state.view.id);
        break;
      case 'log':
        renderLogView();
        break;
      case 'about':
        renderAboutView();
        break;
      default:
        renderHomeView();
        break;
    }
  }

  function renderDrugCard(drug, { cueText = null } = {}) {
    const cat = state.categoriesById.get(drug.category);
    const logs = getDrugLogs(drug.id);
    const routeText = ROUTE_LABELS[drug.routeTag] || drug.route;

    return `
      <button class="drug-card" type="button" data-cat="${esc(drug.category)}" data-open-drug="${esc(drug.id)}">
        <div class="drug-thumb">
          <img src="${esc(drug.photo)}" alt="${esc(drug.names.zh)} 實物外觀" loading="lazy">
        </div>
        <div class="drug-card-body">
          <div class="drug-card-top">
            <div class="drug-card-names">
              <span class="drug-zh">${esc(drug.names.zh)}</span>
              <span class="drug-en">${esc(drug.names.en)}${drug.names.altEn ? ' / ' + esc(drug.names.altEn) : ''}</span>
            </div>
          </div>
          ${cueText
            ? `<div class="drug-cue-box">${highlightClinical(cueText)}</div>`
            : `<div class="drug-indication">${esc(drug.indicationShort)}</div>`
          }
          <div class="badge-row">
            <span class="badge badge-route" data-route="${esc(drug.routeTag)}">${esc(routeText)}</span>
            <span class="badge badge-cat" data-cat="${esc(drug.category)}">${esc(cat ? cat.label : '')}</span>
            ${renderRoleBadges(drug.roles)}
            ${drug.halfDoseAlert ? `<span class="badge badge-halfdose">⚠️ ${esc(drug.halfDoseAlert)}</span>` : ''}
            ${drug.mdRequired ? '<span class="badge badge-md">需 MD 醫導</span>' : ''}
            ${drug.daiOnly ? '<span class="badge badge-dai">DAI 僅 TPS</span>' : ''}
            ${logs.length > 0 ? `<span class="badge badge-logged">已給 ${logs.length} 次</span>` : ''}
          </div>
        </div>
      </button>
    `;
  }

  function renderHomeView() {
    const allDrugs = state.data.drugs;
    const counts = {
      all: allDrugs.length,
      t2: allDrugs.filter((d) => matchesRole(d, 't2')).length,
      tp: allDrugs.filter((d) => matchesRole(d, 'tp')).length,
      tps: allDrugs.filter((d) => matchesRole(d, 'tps')).length
    };
    const hasSearch = state.searchQuery.trim().length > 0;

    mainEl.innerHTML = `
      <section class="control-panel" aria-label="搜尋與身份篩選">
        <div class="search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input id="searchInput" class="search-input" type="text" inputmode="search" enterkeyhint="search" autocapitalize="none"
                 placeholder="搜尋藥名、症狀（如 胸痛、抽搐、喘鳴）"
                 value="${esc(state.searchQuery)}" aria-label="搜尋藥物或症狀">
          <button id="searchClearBtn" class="search-clear-btn" type="button" aria-label="清除搜尋" ${hasSearch ? '' : 'hidden'}>✕</button>
        </div>

        <div class="role-filter-row" role="group" aria-label="依救護員層級篩選">
          ${[
            { id: 'all', label: '全部' },
            { id: 't2', label: 'T2' },
            { id: 'tp', label: 'TP' },
            { id: 'tps', label: 'TPS' }
          ].map((r) => `
            <button class="role-chip ${state.roleFilter === r.id ? 'is-active' : ''}" type="button" data-role="${r.id}" aria-pressed="${state.roleFilter === r.id}">
              <span>${r.label}</span>
              <span class="chip-count">(${counts[r.id]})</span>
            </button>
          `).join('')}
        </div>
      </section>
      <div id="homeResults"></div>
    `;

    bindHomeControlListeners();
    renderHomeResults();
  }

  function renderHomeResults() {
    const resultsEl = document.getElementById('homeResults');
    if (!resultsEl) return;

    const hasSearch = state.searchQuery.trim().length > 0;
    const roleBanner = state.roleFilter === 't2'
      ? `<div class="notice-strip" role="note"><span>⚠️</span><span>目前篩選 <strong>T2</strong>：本手冊中僅 <strong>Berotec（備勞喘）</strong> 標註為 T2 協助患者使用，其餘 17 項限 TP／TPS 使用。</span></div>`
      : '';

    let bodyHTML = '';

    if (hasSearch) {
      const results = getFilteredDrugs({ category: 'all', query: state.searchQuery });
      bodyHTML = `
        <div class="list-meta-bar">
          <span>搜尋結果：「${esc(state.searchQuery.trim())}」</span>
          <span class="tabular">共 ${results.length} 項</span>
        </div>
        ${results.length > 0
          ? `<div class="drug-list">${results.map((d) => renderDrugCard(d)).join('')}</div>`
          : `<div class="empty-state">
              <h3>找不到符合的藥物</h3>
              <p>請改搜中英文藥名、症狀（如胸痛、喘鳴、抽搐、休克、低血糖），或將上方身份篩選切回「全部」。</p>
            </div>`
        }
      `;
    } else {
      bodyHTML = `
        <div class="entry-tabs" role="tablist" aria-label="查閱切入方式">
          <button class="entry-tab-btn ${state.entryMode === 'complaints' ? 'is-active' : ''}" type="button" role="tab" aria-selected="${state.entryMode === 'complaints'}" data-entry="complaints">
            依主訴／情境切入
          </button>
          <button class="entry-tab-btn ${state.entryMode === 'categories' ? 'is-active' : ''}" type="button" role="tab" aria-selected="${state.entryMode === 'categories'}" data-entry="categories">
            依原手冊分類
          </button>
        </div>
      `;

      if (state.entryMode === 'complaints') {
        const cards = state.data.complaints.map((c, idx) => {
          const matchedCount = c.items.filter((item) => {
            const d = state.drugsById.get(item.drugId);
            return d && matchesRole(d, state.roleFilter);
          }).length;
          const isLastOdd = idx === state.data.complaints.length - 1 && state.data.complaints.length % 2 === 1;
          return `
            <button class="complaint-card ${isLastOdd ? 'is-full-span' : ''} ${matchedCount === 0 ? 'is-empty' : ''}"
                    type="button"
                    style="--card-accent: ${esc(c.accent)}"
                    data-open-complaint="${esc(c.id)}">
              <div class="complaint-head">
                <span class="complaint-title">${esc(c.title)}</span>
                <span class="complaint-count">${matchedCount} 藥</span>
              </div>
              <div class="complaint-sub">${esc(c.subtitle)}</div>
            </button>
          `;
        }).join('');

        bodyHTML += `
          <div class="notice-strip is-info">
            <span>ℹ️</span>
            <span>依主訴僅列出本手冊收錄之候選藥物，點選後仍須依臨床評估與禁忌症檢核後再給藥。</span>
          </div>
          <div class="complaint-grid">${cards}</div>
        `;
      } else {
        const cats = [
          { id: 'all', label: '全部', color: '#0F172A' },
          ...state.data.categories
        ];
        const catTabsHTML = cats.map((cat) => {
          const count = getFilteredDrugs({ category: cat.id }).length;
          const active = state.activeCategory === cat.id;
          return `
            <button class="cat-tab ${active ? 'is-active' : ''}"
                    type="button"
                    style="--tab-color: ${esc(cat.color)}"
                    data-select-cat="${esc(cat.id)}">
              <span class="cat-dot" style="background:${esc(cat.color)}"></span>
              <span>${esc(cat.label)}</span>
              <span class="tabular">(${count})</span>
            </button>
          `;
        }).join('');

        const list = getFilteredDrugs({ category: state.activeCategory });
        bodyHTML += `
          <div class="cat-tabs" role="tablist" aria-label="原手冊藥物分類">${catTabsHTML}</div>
          ${list.length > 0
            ? `<div class="drug-list">${list.map((d) => renderDrugCard(d)).join('')}</div>`
            : `<div class="empty-state">
                <h3>此分類下無符合身份之藥物</h3>
                <p>目前身份篩選為 ${esc(state.roleFilter.toUpperCase())}，可切換分類或將身份切回「全部」。</p>
              </div>`
          }
        `;
      }
    }

    resultsEl.innerHTML = `${roleBanner}${bodyHTML}`;
    bindHomeResultListeners(resultsEl);
  }

  function bindHomeControlListeners() {
    const searchInput = document.getElementById('searchInput');
    const searchClearBtn = document.getElementById('searchClearBtn');
    let isComposing = false;
    let debounceTimer = null;

    const syncClearBtn = (val) => {
      if (searchClearBtn) {
        searchClearBtn.hidden = String(val ?? '').trim().length === 0;
      }
    };

    const commitSearch = (val) => {
      clearTimeout(debounceTimer);
      syncClearBtn(val);
      if (state.searchQuery === val) return;
      state.searchQuery = val;
      renderHomeResults();
    };

    if (searchInput) {
      searchInput.addEventListener('compositionstart', () => {
        isComposing = true;
        clearTimeout(debounceTimer);
      });

      searchInput.addEventListener('compositionend', (e) => {
        isComposing = false;
        const val = e.target.value;
        // Wait if trailing Bopomofo remains uncommitted on iOS Zhuyin keyboard
        if (BOPOMOFO_RE.test(val)) return;
        commitSearch(val);
      });

      searchInput.addEventListener('input', (e) => {
        const val = e.target.value;
        // Never mutate DOM while user is actively composing Chinese/Zhuyin
        if (e.isComposing || isComposing || BOPOMOFO_RE.test(val)) {
          clearTimeout(debounceTimer);
          return;
        }
        clearTimeout(debounceTimer);
        if (val.trim() === '') {
          commitSearch('');
          return;
        }
        debounceTimer = setTimeout(() => {
          if (!isComposing && !BOPOMOFO_RE.test(searchInput.value)) {
            commitSearch(searchInput.value);
          }
        }, 140);
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.isComposing && !isComposing) {
          e.preventDefault();
          commitSearch(searchInput.value);
          searchInput.blur();
        }
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        isComposing = false;
        clearTimeout(debounceTimer);
        state.searchQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        syncClearBtn('');
        renderHomeResults();
      });
    }

    mainEl.querySelectorAll('[data-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.roleFilter = btn.dataset.role;
        saveStorage(STORAGE_KEYS.ROLE, state.roleFilter);
        mainEl.querySelectorAll('[data-role]').forEach((b) => {
          const active = b.dataset.role === state.roleFilter;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderHomeResults();
      });
    });
  }

  function bindHomeResultListeners(resultsEl) {
    resultsEl.querySelectorAll('[data-entry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.entryMode = btn.dataset.entry;
        saveStorage(STORAGE_KEYS.ENTRY, state.entryMode);
        renderHomeResults();
      });
    });

    resultsEl.querySelectorAll('[data-select-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.selectCat;
        renderHomeResults();
      });
    });

    resultsEl.querySelectorAll('[data-open-complaint]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate({ name: 'complaint', id: btn.dataset.openComplaint }, { recordReturn: true });
      });
    });

    resultsEl.querySelectorAll('[data-open-drug]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate({ name: 'drug', id: btn.dataset.openDrug }, { recordReturn: true });
      });
    });
  }

  function renderComplaintView(complaintId) {
    const complaint = state.complaintsById.get(complaintId);
    if (!complaint) {
      navigate({ name: 'home' });
      return;
    }

    const matchedItems = complaint.items
      .map((item) => ({ item, drug: state.drugsById.get(item.drugId) }))
      .filter(({ drug }) => drug && matchesRole(drug, state.roleFilter));

    const hiddenByRole = complaint.items.length - matchedItems.length;

    mainEl.innerHTML = `
      <div class="subhead-bar">
        <button id="backBtn" class="back-btn" type="button">← 返回查詢</button>
        <span class="page-ref">主訴情境・${complaint.items.length} 項候選</span>
      </div>

      <section class="complaint-hero" style="--hero-accent: ${esc(complaint.accent)}">
        <h1>${esc(complaint.title)}</h1>
        <p>${esc(complaint.subtitle)}</p>
      </section>

      <div class="notice-strip" role="note">
        <span>⚠️</span>
        <span>${highlightClinical(complaint.triageNote)}</span>
      </div>

      ${hiddenByRole > 0 ? `
        <div class="notice-strip is-info">
          <span>🔒</span>
          <span>目前身份篩選為 <strong>${esc(state.roleFilter.toUpperCase())}</strong>，已隱藏 ${hiddenByRole} 項非本層級權限藥物。
            <button id="resetRoleBtn" type="button" style="border:none;background:none;color:var(--cat-trauma);font-weight:900;text-decoration:underline;padding:0 4px;">顯示全部</button>
          </span>
        </div>
      ` : ''}

      ${matchedItems.length > 0
        ? `<div class="drug-list">${matchedItems.map(({ item, drug }) => renderDrugCard(drug, { cueText: item.cue })).join('')}</div>`
        : `<div class="empty-state">
            <h3>目前篩選層級（${esc(state.roleFilter.toUpperCase())}）無可用藥物</h3>
            <p>此情境之藥物需要較高救護員資格（例如 TP 或受過 DAI 訓練之 TPS）。</p>
          </div>`
      }
    `;

    document.getElementById('backBtn')?.addEventListener('click', () => {
      navigate({ name: 'home' });
    });

    document.getElementById('resetRoleBtn')?.addEventListener('click', () => {
      state.roleFilter = 'all';
      saveStorage(STORAGE_KEYS.ROLE, 'all');
      renderComplaintView(complaintId);
    });

    mainEl.querySelectorAll('[data-open-drug]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate({ name: 'drug', id: btn.dataset.openDrug }, { recordReturn: true });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Weight Calculator Logic (Strictly faithful to manual formulas)
     ------------------------------------------------------------------------ */
  function computeWeightDose(calc, rawValue) {
    const trimmed = String(rawValue ?? '').trim();
    if (!trimmed) {
      return { status: 'empty' };
    }
    const kg = Number(trimmed);
    if (!Number.isFinite(kg) || kg <= 0 || kg > 250) {
      return { status: 'error', message: '請輸入有效體重（1 – 250 kg）' };
    }

    switch (calc.type) {
      case 'd10w_pediatric': {
        const vol = kg * 5;
        const syringes = Math.ceil(vol / 20);
        const warnings = [];
        if (kg >= (calc.pediatricWarnKg || 40)) {
          warnings.push(`輸入體重 ${formatNum(kg, 1)} kg 已達兒童警示值（≥40kg），請確認是否改採成人 D50W 劑量（2 支 / 40ml IV）。`);
        }
        return {
          status: 'ok',
          main: `D10W ${formatNum(vol, 1)} ml`,
          sub: `算式：${formatNum(kg, 1)} kg × 5 ml/kg = ${formatNum(vol, 1)} ml（約需 20cc 空針 ${syringes} 支；每 20cc = D50W 4cc + N/S 16cc 至 20cc 刻度）`,
          warnings
        };
      }

      case 'epi_pediatric': {
        const rawMg = kg * 0.01;
        const cappedMg = Math.min(rawMg, 0.3);
        const rawMl = kg / 10;
        const cappedMl = Math.min(rawMl, 3.0);
        const warnings = [];
        if (rawMg > 0.3) {
          warnings.push(`依體重原算 ${formatNum(rawMg, 2)} mg（${formatNum(rawMl, 2)} ml），已達小兒單次上限 0.3 mg（稀釋液 3 ml）。`);
        }
        if (kg >= (calc.pediatricWarnKg || 35)) {
          warnings.push(`體重 ≥35 kg，請確認患者年齡／是否改採成人肌肉注射劑量（半支 0.5mg IM）。`);
        }
        return {
          status: 'ok',
          main: `${formatNum(cappedMg, 2)} mg（稀釋液 ${formatNum(cappedMl, 2)} ml）`,
          sub: `算式：${formatNum(kg, 1)} kg × 0.01 mg/kg；1 支 (1mg) 加 9ml NS 稀釋後每 10kg 打 1ml，上限 3ml`,
          warnings
        };
      }

      case 'atropine_dai': {
        const rawMg = kg * 0.01;
        const finalMg = Math.max(rawMg, 0.1);
        const warnings = [];
        if (rawMg < 0.1) {
          warnings.push(`原算 ${formatNum(rawMg, 2)} mg 低於手冊下限，依規定最低施打劑量為 0.1 mg。`);
        }
        return {
          status: 'ok',
          main: `${formatNum(finalMg, 2)} mg IV`,
          sub: `算式：${formatNum(kg, 1)} kg × 0.01 mg/kg（最低 0.1mg）；手冊未載明安瓿 ml 數，請依現場實際安瓿濃度抽藥。`,
          warnings
        };
      }

      case 'midazolam_dai': {
        const rawLow = kg * 0.1;
        const rawHigh = kg * 0.3;
        const low = Math.min(rawLow, 5.0);
        const high = Math.min(rawHigh, 5.0);
        const warnings = [];
        if (rawHigh > 5.0) {
          warnings.push(`原算範圍 ${formatNum(rawLow, 2)} – ${formatNum(rawHigh, 2)} mg，已套用最大劑量上限 5 mg。`);
        }
        const mainText = low === high
          ? `5 mg IV（已達最大劑量）`
          : `${formatNum(low, 2)} – ${formatNum(high, 2)} mg IV`;
        return {
          status: 'ok',
          main: mainText,
          sub: `算式：${formatNum(kg, 1)} kg × 0.1–0.3 mg/kg（上限 5mg）；手冊未載明安瓿 ml 數，請依現場安瓿濃度換算。`,
          warnings
        };
      }

      case 'ketamine_dai': {
        const lowMg = kg * 1;
        const highMg = kg * 2;
        const lowMl = lowMg / 50;
        const highMl = highMg / 50;
        return {
          status: 'ok',
          main: `${formatNum(lowMg, 1)} – ${formatNum(highMg, 1)} mg IV`,
          sub: `算式：${formatNum(kg, 1)} kg × 1–2 mg/kg；依規格 10cc = 500mg（50mg/ml）換算約 ${formatNum(lowMl, 2)} – ${formatNum(highMl, 2)} ml`,
          warnings: []
        };
      }

      case 'succinylcholine_dai': {
        const lowMg = kg * 1;
        const highMg = kg * 2;
        return {
          status: 'ok',
          main: `${formatNum(lowMg, 1)} – ${formatNum(highMg, 1)} mg IV`,
          sub: `算式：${formatNum(kg, 1)} kg × 1–2 mg/kg；此藥為粉劑（1 vial = 500mg），手冊未載明泡製稀釋體積，請依標準泡製濃度人工換算 ml。`,
          warnings: []
        };
      }

      default:
        return { status: 'empty' };
    }
  }

  function renderCalculatorCard(drug) {
    if (!drug.calculator) return '';
    const calc = drug.calculator;
    const isPeds = calc.type === 'd10w_pediatric' || calc.type === 'epi_pediatric';
    const presets = isPeds ? [10, 15, 20, 25, 30] : [50, 60, 70, 80, 90];
    const currentVal = state.weightInputs[drug.id] ?? '';

    return `
      <section class="calc-card" aria-label="${esc(calc.title)}">
        <div class="calc-head">
          <span>🧮 ${esc(calc.title)}</span>
          <span>輔助試算</span>
        </div>
        <div class="calc-body">
          <p class="calc-formula">${esc(calc.formulaText)}</p>
          <div class="calc-input-row">
            <div class="calc-input-wrap">
              <input id="weightInput" class="calc-input" type="number" inputmode="decimal" min="1" max="250" step="0.5"
                     placeholder="輸入體重" value="${esc(currentVal)}" aria-label="患者體重（公斤）">
              <span class="calc-unit">kg</span>
            </div>
            <button id="weightClearBtn" class="calc-clear-btn" type="button">清除</button>
          </div>
          <div class="preset-row" role="group" aria-label="快速體重預設">
            ${presets.map((w) => `<button class="preset-btn" type="button" data-preset-kg="${w}">${w} kg</button>`).join('')}
          </div>
          <div id="calcOutput"></div>
          <p class="calc-disclaimer">※ 僅供現場輔助換算，抽藥與給藥前務必由救護人員人工覆核劑量與稀釋濃度。</p>
        </div>
      </section>
    `;
  }

  function updateCalculatorOutput(drug) {
    const outEl = document.getElementById('calcOutput');
    if (!outEl || !drug.calculator) return;
    const res = computeWeightDose(drug.calculator, state.weightInputs[drug.id]);

    if (res.status === 'empty') {
      outEl.innerHTML = '';
      return;
    }
    if (res.status === 'error') {
      outEl.innerHTML = `<div class="calc-warn" role="alert">⚠️ ${esc(res.message)}</div>`;
      return;
    }
    outEl.innerHTML = `
      <div class="calc-result" role="status">
        <div class="calc-result-main">${esc(res.main)}</div>
        <div class="calc-result-sub">${esc(res.sub)}</div>
        ${res.warnings.map((w) => `<div class="calc-warn">⚠️ ${esc(w)}</div>`).join('')}
      </div>
    `;
  }

  function renderDrugLogWidget(drug) {
    const entries = getDrugLogs(drug.id);
    const latest = entries[entries.length - 1];
    const rule = drug.repeatRule || {};
    const reachedMax = rule.maxCount && entries.length >= rule.maxCount;
    const nextIdx = entries.length;
    const nextStepLabel = (rule.stepLabels && rule.stepLabels[nextIdx])
      ? rule.stepLabels[nextIdx]
      : (rule.unit || '次');

    const elapsedHTML = latest
      ? `<span class="log-elapsed" data-elapsed-ts="${latest.timestamp}" data-due-min="${rule.intervalMin || ''}">距上次 ${formatElapsed(Date.now() - latest.timestamp)}</span>`
      : `<span class="log-elapsed">尚無紀錄</span>`;

    return `
      <section class="log-widget" aria-label="給藥時間紀錄">
        <div class="log-widget-head">
          <span class="log-widget-title">⏱ 本次案件給藥紀錄（已給 ${entries.length}${rule.maxCount ? '/' + rule.maxCount : ''} 次）</span>
          ${elapsedHTML}
        </div>
        ${reachedMax ? `
          <div class="calc-warn" style="margin-top:0;margin-bottom:8px;">
            ⚠️ 已達手冊建議次數上限（${entries.length}/${rule.maxCount} 次），再次給藥前請重新確認流程或醫導指示。
          </div>
        ` : ''}
        <button id="logDoseNowBtn" class="log-add-btn" type="button">
          <span>＋ 記錄此次給藥時間（第 ${entries.length + 1} 次・${esc(nextStepLabel)}）</span>
        </button>
        ${entries.length > 0 ? `
          <div class="log-mini-list">
            ${entries.slice().reverse().map((e, i) => `
              <div class="log-mini-item">
                <span>第 ${entries.length - i} 次・${esc(e.doseLabel)}</span>
                <span>${formatTime(e.timestamp)}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </section>
    `;
  }

  function renderDrugDetailView(drugId) {
    const drug = state.drugsById.get(drugId);
    if (!drug) {
      navigate({ name: 'home' });
      return;
    }

    const cat = state.categoriesById.get(drug.category);
    const sibling = getSiblingDrug(drug);
    const routeText = ROUTE_LABELS[drug.routeTag] || drug.route;
    const isUnlocked = state.fastMode || state.confirmedContraIds.has(drug.id);

    const step2HTML = isUnlocked ? `
      <div id="step2Content">
        ${!state.fastMode ? `
          <div class="gate-passed-strip">
            <span>✓ 已完成外觀與禁忌症檢核</span>
            <button id="relockGateBtn" type="button" style="border:none;background:none;color:inherit;font-weight:800;text-decoration:underline;">重新收合</button>
          </div>
        ` : ''}

        <section class="dose-metrics" aria-label="關鍵劑量摘要">
          <div class="metric-box is-primary">
            <div class="metric-label">關鍵劑量／途徑</div>
            <div class="metric-value">${esc(drug.highlights.dose)}</div>
          </div>
          <div class="metric-box">
            <div class="metric-label">時機／間隔</div>
            <div class="metric-value">${esc(drug.highlights.interval)}</div>
          </div>
          <div class="metric-box">
            <div class="metric-label">上限／備註</div>
            <div class="metric-value">${esc(drug.highlights.maxDose)}</div>
          </div>
        </section>

        <section class="section-card">
          <div class="section-head is-admin">
            <span>3. 用藥方式</span>
            <span class="badge badge-route" data-route="${esc(drug.routeTag)}">${esc(routeText)}</span>
          </div>
          ${drug.halfDoseAlert ? `<div class="halfdose-callout" role="note">⚠️ 劑量防呆提醒：${esc(drug.halfDoseAlert)}（規格 ${esc(drug.spec)}，抽藥前請核對刻度）</div>` : ''}
          <ul class="section-list">
            ${drug.administration.map((line) => `<li>${highlightClinical(line)}</li>`).join('')}
          </ul>
        </section>

        ${renderCalculatorCard(drug)}
        ${renderDrugLogWidget(drug)}

        <section class="section-card">
          <div class="section-head"><span>4. 注意事項</span></div>
          <ul class="section-list">
            ${drug.precautions.map((line) => `<li>${highlightClinical(line)}</li>`).join('')}
          </ul>
        </section>
      </div>
    ` : `
      <div class="gate-box">
        <button id="confirmContraBtn" class="gate-confirm-btn" type="button">
          ✓ 已確認符合適應症、外觀與無禁忌症 → 展開給藥方式
        </button>
        <p class="gate-helper">若需一頁直接展開所有內容，可點選右上角切換為「快速模式」。</p>
      </div>
    `;

    mainEl.innerHTML = `
      <div class="subhead-bar">
        <button id="detailBackBtn" class="back-btn" type="button">← 返回</button>
        <span class="page-ref">${esc(cat ? cat.label : '')}・${esc(drug.code)} (P.${drug.page})</span>
      </div>

      ${drug.duplicateWarning && sibling ? `
        <div class="dup-alert" role="alert">
          <p class="dup-alert-text">⚠️ ${esc(drug.duplicateWarning)}</p>
          <button id="switchSiblingBtn" class="dup-switch-btn" type="button" data-sibling="${esc(sibling.id)}">
            ⇄ 切換至：${esc(sibling.names.zh)}（${esc(sibling.indicationShort)}）
          </button>
        </div>
      ` : ''}

      <section class="detail-hero" data-cat="${esc(drug.category)}">
        <div class="detail-title-row">
          <div>
            <h1 class="detail-zh">${esc(drug.names.zh)}</h1>
            <p class="detail-en">${esc(drug.names.en)}${drug.names.altEn ? ' / ' + esc(drug.names.altEn) : ''}</p>
          </div>
          <span class="badge badge-route" data-route="${esc(drug.routeTag)}" style="font-size:13px;padding:4px 9px;">${esc(routeText)}</span>
        </div>

        <p class="detail-purpose">${esc(drug.purpose)}</p>

        <div class="badge-row" style="margin-top:10px;">
          <span class="badge badge-cat" data-cat="${esc(drug.category)}">${esc(cat ? cat.label : '')}</span>
          ${renderRoleBadges(drug.roles)}
          ${drug.halfDoseAlert ? `<span class="badge badge-halfdose">⚠️ ${esc(drug.halfDoseAlert)}</span>` : ''}
          ${drug.mdRequired ? '<span class="badge badge-md">⚠️ 需 MD 線上醫導</span>' : ''}
          ${drug.daiOnly ? '<span class="badge badge-dai">僅限受過 DAI 訓練 TPS</span>' : ''}
        </div>

        <div class="detail-spec-strip">
          <span>藥品規格</span>
          <span class="detail-spec-val">${esc(drug.spec)}</span>
        </div>
      </section>

      <section class="section-card is-indication" aria-label="評估使用時機（適應症）">
        <div class="section-head is-indication-head">
          <span>1. 評估使用時機（適應症）</span>
          <span style="font-size:12px;opacity:0.85;">先確認符合條件</span>
        </div>
        <ul class="section-list">
          ${drug.assessment.map((line) => `<li>${highlightClinical(line)}</li>`).join('')}
        </ul>
      </section>

      <section class="photo-card" aria-label="藥物實物外觀">
        <button id="openPhotoBtn" class="photo-btn" type="button">
          <img src="${esc(drug.photo)}" alt="${esc(drug.names.zh)} 實物外觀與比例尺">
          <span class="photo-zoom-hint">🔍 點擊放大檢視實物與刻度</span>
        </button>
      </section>

      <section class="contra-card" aria-label="禁忌症">
        <div class="contra-head">
          <span class="contra-head-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
            </svg>
            2. 禁忌症
          </span>
          <span class="contra-head-sub">遇此情況不得給藥</span>
        </div>
        <ul class="contra-list">
          ${drug.contraindications.map((c) => `<li>${esc(c)}</li>`).join('')}
        </ul>
      </section>

      ${step2HTML}
    `;

    // Bind detail events
    document.getElementById('detailBackBtn')?.addEventListener('click', () => {
      navigate(state.returnView || { name: 'home' });
    });

    document.getElementById('switchSiblingBtn')?.addEventListener('click', (e) => {
      const targetId = e.currentTarget.dataset.sibling;
      navigate({ name: 'drug', id: targetId });
    });

    document.getElementById('openPhotoBtn')?.addEventListener('click', () => {
      openPhotoModal(drug);
    });

    document.getElementById('confirmContraBtn')?.addEventListener('click', () => {
      state.confirmedContraIds.add(drug.id);
      renderDrugDetailView(drug.id);
      const step2 = document.getElementById('step2Content');
      if (step2) {
        step2.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    document.getElementById('relockGateBtn')?.addEventListener('click', () => {
      state.confirmedContraIds.delete(drug.id);
      renderDrugDetailView(drug.id);
    });

    // Calculator bindings
    if (isUnlocked && drug.calculator) {
      const weightInput = document.getElementById('weightInput');
      const weightClearBtn = document.getElementById('weightClearBtn');
      updateCalculatorOutput(drug);

      weightInput?.addEventListener('input', (e) => {
        state.weightInputs[drug.id] = e.target.value;
        updateCalculatorOutput(drug);
      });

      weightClearBtn?.addEventListener('click', () => {
        state.weightInputs[drug.id] = '';
        if (weightInput) {
          weightInput.value = '';
          weightInput.focus();
        }
        updateCalculatorOutput(drug);
      });

      mainEl.querySelectorAll('[data-preset-kg]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.presetKg;
          state.weightInputs[drug.id] = val;
          if (weightInput) weightInput.value = val;
          updateCalculatorOutput(drug);
        });
      });
    }

    // Log dose button binding
    document.getElementById('logDoseNowBtn')?.addEventListener('click', () => {
      addDoseLog(drug);
      renderDrugDetailView(drug.id);
    });

    tickElapsedDisplays();
  }

  /* ------------------------------------------------------------------------
     Handover Log Operations & View
     ------------------------------------------------------------------------ */
  function addDoseLog(drug) {
    const existing = getDrugLogs(drug.id);
    const rule = drug.repeatRule || {};
    const stepLabel = (rule.stepLabels && rule.stepLabels[existing.length])
      ? rule.stepLabels[existing.length]
      : (rule.unit || '次');

    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      drugId: drug.id,
      drugName: `${drug.names.zh} (${drug.names.en})`,
      indicationShort: drug.indicationShort,
      category: drug.category,
      routeTag: drug.routeTag,
      doseLabel: stepLabel,
      timestamp: Date.now()
    };

    state.logs.push(entry);
    saveStorage(STORAGE_KEYS.LOGS, JSON.stringify(state.logs));
    updateLogBadge();
    showToast(`已記錄 ${drug.names.zh} 第 ${existing.length + 1} 次（${formatTime(entry.timestamp)}）`);
  }

  function deleteLogEntry(entryId) {
    state.logs = state.logs.filter((e) => e.id !== entryId);
    saveStorage(STORAGE_KEYS.LOGS, JSON.stringify(state.logs));
    updateLogBadge();
    renderLogView();
  }

  function clearAllLogs() {
    state.logs = [];
    state.caseNote = '';
    state.confirmingClear = false;
    saveStorage(STORAGE_KEYS.LOGS, '[]');
    saveStorage(STORAGE_KEYS.CASE_NOTE, '');
    updateLogBadge();
    showToast('已清空本次案件給藥紀錄');
    renderLogView();
  }

  function buildHandoverText() {
    const lines = ['【EMT 到院前給藥交班紀錄】'];
    if (state.caseNote.trim()) {
      lines.push(`案件備註：${state.caseNote.trim()}`);
    }
    const perDrugCounter = new Map();
    state.logs.forEach((e) => {
      const n = (perDrugCounter.get(e.drugId) || 0) + 1;
      perDrugCounter.set(e.drugId, n);
      lines.push(`${formatTime(e.timestamp)}｜${e.drugName} [${ROUTE_LABELS[e.routeTag] || e.routeTag}] 第${n}次・${e.doseLabel}`);
    });
    lines.push(`共計 ${state.logs.length} 筆給藥紀錄（請人工覆核）`);
    return lines.join('\n');
  }

  function copyHandoverText() {
    const text = buildHandoverText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast('已複製交班紀錄至剪貼簿'))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('已複製交班紀錄至剪貼簿');
    } catch {
      showToast('瀏覽器阻擋自動複製，請手動截圖或選取');
    }
    document.body.removeChild(ta);
  }

  function renderLogView() {
    // Group summary by drugId
    const groups = new Map();
    state.logs.forEach((e) => {
      if (!groups.has(e.drugId)) groups.set(e.drugId, []);
      groups.get(e.drugId).push(e);
    });

    const summaryHTML = Array.from(groups.entries()).map(([drugId, entries]) => {
      const drug = state.drugsById.get(drugId);
      const latest = entries[entries.length - 1];
      const rule = drug ? (drug.repeatRule || {}) : {};
      return `
        <div class="case-drug-row" data-cat="${esc(latest.category || 'other')}">
          <div>
            <div style="font-weight:900;font-size:15.5px;">${esc(latest.drugName)}</div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              累計 ${entries.length}${rule.maxCount ? '/' + rule.maxCount : ''} 次・末次 ${formatTime(latest.timestamp)}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="log-elapsed" data-elapsed-ts="${latest.timestamp}" data-due-min="${rule.intervalMin || ''}">
              ${formatElapsed(Date.now() - latest.timestamp)}
            </span>
            ${drug ? `<button class="back-btn" style="min-height:36px;padding:0 10px;font-size:13px;" type="button" data-open-drug="${esc(drug.id)}">查看</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    const timelineHTML = state.logs.slice().reverse().map((entry) => {
      const sameDrugBefore = state.logs.filter((x) => x.drugId === entry.drugId && x.timestamp <= entry.timestamp).length;
      return `
        <div class="timeline-item">
          <div class="timeline-time">${formatTime(entry.timestamp)}</div>
          <div class="timeline-info">
            <div class="timeline-name">
              ${esc(entry.drugName)}
              <span class="badge badge-route" data-route="${esc(entry.routeTag)}" style="margin-left:4px;">${esc(ROUTE_LABELS[entry.routeTag] || entry.routeTag)}</span>
            </div>
            <div class="timeline-meta">第 ${sameDrugBefore} 次・${esc(entry.doseLabel)}</div>
          </div>
          <button class="icon-del-btn" type="button" data-del-log="${esc(entry.id)}" aria-label="刪除此筆紀錄">✕</button>
        </div>
      `;
    }).join('');

    mainEl.innerHTML = `
      <div class="notice-strip" role="note">
        <span>⚠️</span>
        <span>網頁於手機鎖屏或切換背景後無法保證準時響鈴，此處僅作<strong>給藥時間追蹤與到院交班紀錄</strong>使用（喚醒後會依系統時間重新校正經過時間）。</span>
      </div>

      <div class="log-page-actions">
        <button id="copyLogBtn" class="action-btn is-primary" type="button" ${state.logs.length === 0 ? 'disabled' : ''}>
          📋 複製交班文字
        </button>
        <button id="requestClearLogBtn" class="action-btn is-danger" type="button" ${state.logs.length === 0 && !state.caseNote ? 'disabled' : ''}>
          🗑 清空本次案件
        </button>
      </div>

      ${state.confirmingClear ? `
        <div class="confirm-clear-bar" role="alert">
          <p>確定要清空本次案件的全部 ${state.logs.length} 筆給藥紀錄與備註嗎？此動作無法復原。</p>
          <div class="confirm-clear-btns">
            <button id="cancelClearBtn" class="action-btn" type="button">取消</button>
            <button id="confirmClearBtn" class="action-btn is-danger" type="button">確認清空</button>
          </div>
        </div>
      ` : ''}

      <section class="section-card" style="padding:10px 12px;">
        <label for="caseNoteInput" style="display:block;font-size:13px;font-weight:800;margin-bottom:6px;color:var(--text-secondary);">
          案件簡短備註（選填，僅存於本機，請勿輸入完整個資）
        </label>
        <input id="caseNoteInput" class="search-input" style="padding-left:12px;padding-right:12px;min-height:44px;font-size:15px;"
               type="text" placeholder="例：OHCA 電擊 3 次、體重約 70kg" value="${esc(state.caseNote)}">
      </section>

      ${state.logs.length > 0 ? `
        <div class="list-meta-bar">
          <span>各藥品累計與距上次間隔</span>
          <span>${groups.size} 種藥物</span>
        </div>
        <div class="case-summary-grid">${summaryHTML}</div>

        <div class="list-meta-bar">
          <span>給藥時間軸（最新在上）</span>
          <span>共 ${state.logs.length} 筆</span>
        </div>
        <div class="timeline-list">${timelineHTML}</div>
      ` : `
        <div class="empty-state">
          <h3>目前尚無給藥紀錄</h3>
          <p>請於任一藥品頁展開給藥方式後，點擊「記錄此次給藥時間」即可建立本次案件的交班時間軸。</p>
        </div>
      `}
    `;

    document.getElementById('copyLogBtn')?.addEventListener('click', copyHandoverText);
    document.getElementById('requestClearLogBtn')?.addEventListener('click', () => {
      state.confirmingClear = true;
      renderLogView();
    });
    document.getElementById('cancelClearBtn')?.addEventListener('click', () => {
      state.confirmingClear = false;
      renderLogView();
    });
    document.getElementById('confirmClearBtn')?.addEventListener('click', clearAllLogs);

    document.getElementById('caseNoteInput')?.addEventListener('input', (e) => {
      state.caseNote = e.target.value;
      saveStorage(STORAGE_KEYS.CASE_NOTE, state.caseNote);
    });

    mainEl.querySelectorAll('[data-del-log]').forEach((btn) => {
      btn.addEventListener('click', () => deleteLogEntry(btn.dataset.delLog));
    });

    mainEl.querySelectorAll('[data-open-drug]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate({ name: 'drug', id: btn.dataset.openDrug }, { recordReturn: true });
      });
    });

    tickElapsedDisplays();
  }

  /* ------------------------------------------------------------------------
     About / Install / Credits View
     ------------------------------------------------------------------------ */
  function renderAboutView() {
    const meta = state.data.meta;
    const credits = meta.credits;

    mainEl.innerHTML = `
      <section class="section-card" style="padding-bottom:14px;">
        <div class="about-emblems">
          <div class="emblem-tile"><img src="./assets/icons/ntfd-logo.png" alt="新北市政府消防局局徽"></div>
          <div class="emblem-tile"><img src="./assets/icons/emt7-logo.png" alt="七大緊急救護智庫標誌"></div>
        </div>
        <h1 class="about-title">${esc(meta.title)}</h1>
        <p class="about-ver">PWA v${esc(meta.version)}｜手冊基準日 ${esc(meta.sourceDate)}</p>
        <div style="padding:0 14px;">
          <div class="notice-strip" style="margin-bottom:0;">
            <span>⚠️</span>
            <span>${esc(meta.disclaimer)}</span>
          </div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head"><span>📱 手機離線安裝步驟（加入主畫面）</span></div>
        <ol class="install-steps">
          <li><strong>iPhone（必須使用 Safari 開啟）</strong>：點選下方「分享」圖示（方框向上箭頭）→ 向下滑選擇「<strong>加入主畫面</strong>」→ 點「新增」。</li>
          <li><strong>Android（Chrome 開啟）</strong>：點選右上角「⋮」選單 → 選擇「<strong>安裝應用程式</strong>」或「<strong>加到主畫面</strong>」。</li>
          <li><strong>離線使用提醒</strong>：首次安裝完成且頁首顯示「<strong>離線就緒</strong>」後，無訊號時仍可開啟所有 18 項藥品與實拍照；iOS 裝置建議每隔數天連網開啟一次以維持系統離線快取。</li>
        </ol>
      </section>

      <section class="section-card">
        <div class="section-head"><span>📖 檢核模式與快速模式說明</span></div>
        <ol class="install-steps">
          <li><strong>檢核模式（預設）</strong>：還原原紙本口袋書左右翻頁邏輯，先核對可用身份、藥品實物外觀與禁忌症，確認無禁忌症後再點擊展開給藥方式。</li>
          <li><strong>快速模式</strong>：點選右上角按鈕即可切換，直接一頁完整展開禁忌症、評估時機與用藥方式（設定會自動記憶於手機）。</li>
        </ol>
      </section>

      <section class="section-card">
        <div class="section-head"><span>👥 編輯小組（依原手冊保留）</span></div>
        <div class="credits-grid">
          <div class="credits-row"><strong>主辦單位：</strong>${esc(credits.organizer)}</div>
          <div class="credits-row"><strong>協辦單位：</strong>${esc(credits.coOrganizer)}</div>
          <div class="credits-row">
            <strong>編輯群：</strong>
            <div class="editor-chips">
              ${credits.editors.map((name) => `<span class="editor-chip">${esc(name)}</span>`).join('')}
            </div>
          </div>
          <div class="credits-row" style="margin-top:10px;"><strong>版面設計：</strong>${esc(credits.layoutDesigner)}</div>
          <div class="credits-row" style="margin-bottom:0;"><strong>特別感謝：</strong>${esc(credits.medicalDirector)}</div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Photo Lightbox Modal
     ------------------------------------------------------------------------ */
  function openPhotoModal(drug) {
    photoModalTitle.textContent = `${drug.names.zh} / ${drug.names.en}`;
    photoModalImg.src = drug.photo;
    photoModalImg.alt = `${drug.names.zh} 實物放大照片`;
    photoModalCaption.textContent = `規格：${drug.spec}｜途徑：${drug.route}`;
    photoModal.hidden = false;
    closePhotoModalBtn.focus();
  }

  function closePhotoModal() {
    photoModal.hidden = true;
    photoModalImg.src = '';
  }

  /* ------------------------------------------------------------------------
     Live Elapsed Timer Ticker (No full DOM re-render)
     ------------------------------------------------------------------------ */
  function tickElapsedDisplays() {
    const now = Date.now();
    document.querySelectorAll('[data-elapsed-ts]').forEach((el) => {
      const ts = Number(el.dataset.elapsedTs);
      if (!Number.isFinite(ts)) return;
      const elapsedMs = now - ts;
      const prefix = el.textContent.startsWith('距上次') ? '距上次 ' : '';
      el.textContent = `${prefix}${formatElapsed(elapsedMs)}`;

      const dueMin = Number(el.dataset.dueMin);
      if (dueMin > 0 && elapsedMs >= dueMin * 60 * 1000) {
        el.classList.add('is-due');
      } else {
        el.classList.remove('is-due');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Service Worker Registration
     ------------------------------------------------------------------------ */
  function registerSW() {
    if (location.protocol === 'file:' || !('serviceWorker' in navigator)) {
      updateOfflineStatus();
      return;
    }
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !reloaded) {
        reloaded = true;
        window.location.reload();
      }
    });

    navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => {});
        if (reg.active) {
          state.swReady = true;
          updateOfflineStatus();
        }
        return navigator.serviceWorker.ready;
      })
      .then(() => {
        state.swReady = true;
        updateOfflineStatus();
      })
      .catch(() => {
        updateOfflineStatus();
      });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function bindGlobalListeners() {
    brandHomeBtn.addEventListener('click', () => {
      state.searchQuery = '';
      navigate({ name: 'home' });
    });

    themeToggleBtn.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveStorage(STORAGE_KEYS.THEME, state.theme);
      applyTheme();
      showToast(state.theme === 'dark' ? '已切換為夜間深色模式' : '已切換為日間高對比模式');
    });

    modeToggleBtn.addEventListener('click', () => {
      state.fastMode = !state.fastMode;
      saveStorage(STORAGE_KEYS.FAST_MODE, String(state.fastMode));
      applyModeButton();
      showToast(state.fastMode ? '已切換：快速模式（單頁全展開）' : '已切換：檢核模式（先確認禁忌症）');
      if (state.view.name === 'drug') {
        renderDrugDetailView(state.view.id);
      }
    });

    navBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.nav;
        if (target === 'home') {
          navigate({ name: 'home' });
        } else if (target === 'log') {
          navigate({ name: 'log' });
        } else if (target === 'about') {
          navigate({ name: 'about' });
        }
      });
    });

    closePhotoModalBtn.addEventListener('click', closePhotoModal);
    photoModal.addEventListener('click', (e) => {
      if (e.target === photoModal) closePhotoModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !photoModal.hidden) {
        closePhotoModal();
      }
    });

    const syncFromHash = () => {
      const next = parseHash();
      if (next.name !== state.view.name || next.id !== state.view.id) {
        state.view = next;
        render();
      }
    };
    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('online', updateOfflineStatus);
    window.addEventListener('offline', updateOfflineStatus);
  }

  function init() {
    applyTheme();
    applyModeButton();
    bindGlobalListeners();
    registerSW();
    updateOfflineStatus();

    const data = window.EMT_DRUGS_DATA;
    if (!data || !Array.isArray(data.drugs)) {
      mainEl.innerHTML = `
        <div class="empty-state">
          <h3>資料載入失敗</h3>
          <p>找不到藥物資料庫（docs/data/drugs-data.js 未成功載入）。請確認完整下載整個 docs 資料夾且未遺漏 data 目錄。</p>
        </div>
      `;
      return;
    }

    state.data = data;
    data.drugs.forEach((d) => state.drugsById.set(d.id, d));
    data.categories.forEach((c) => state.categoriesById.set(c.id, c));
    data.complaints.forEach((c) => state.complaintsById.set(c.id, c));

    state.view = parseHash();
    render();
    setInterval(tickElapsedDisplays, 1000);
  }

  init();
})();
