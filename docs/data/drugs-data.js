// 新北市政府消防局 藥物使用手冊資料庫（單一資料來源，同時支援 file:// 本機開啟與 HTTPS PWA）
window.EMT_DRUGS_DATA = {
  "meta": {
    "title": "新北市政府消防局 藥物使用手冊",
    "shortTitle": "新北消防 救護藥典",
    "version": "1.0.4",
    "sourceDate": "2025-01-18",
    "disclaimer": "本工具依新北市政府消防局《藥物使用手冊》數位化製作，僅供訓練與出勤輔助查詢。實際給藥請以現行最新官方救護流程、線上醫療指導醫師指示及現場臨床評估為準。體重計算結果與時間紀錄均須由救護人員人工覆核。",
    "credits": {
      "organizer": "緊急救護科",
      "coOrganizer": "七大緊急救護智庫",
      "editors": [
        "黃瓊瑤",
        "廖翌茜",
        "陳俊中",
        "周少軒",
        "林昱佑",
        "吳冠儀",
        "羅祐旻",
        "藍茂誠",
        "張鐘嘉",
        "曾暐桐",
        "高承鈺",
        "林高源",
        "柯廷儒",
        "陳中",
        "張凌豪",
        "劉振宇"
      ],
      "layoutDesigner": "曾暐桐",
      "medicalDirector": "醫療指導醫師 劉英國"
    }
  },
  "categories": [
    {
      "id": "cardiac",
      "label": "心臟",
      "count": 4,
      "color": "#C62828",
      "desc": "胸痛、心搏過緩、急性肺水腫"
    },
    {
      "id": "trauma",
      "label": "創傷",
      "count": 3,
      "color": "#1565C0",
      "desc": "夾困受困、外傷止痛、創傷出血"
    },
    {
      "id": "ohca",
      "label": "OHCA",
      "count": 2,
      "color": "#1F2937",
      "desc": "心肺功能停止急救用藥"
    },
    {
      "id": "other",
      "label": "其他",
      "count": 9,
      "color": "#2E7D32",
      "desc": "低血糖、喘鳴哮鳴、抽搐、過敏、DAI"
    }
  ],
  "complaints": [
    {
      "id": "chest-pain",
      "title": "胸痛／疑似心梗",
      "subtitle": "缺血性胸痛、STEMI",
      "icon": "heart",
      "accent": "#C62828",
      "triageNote": "先排除主動脈剝離（測雙側血壓差）、確認 12 Lead ECG 與血壓／脈搏／壯陽藥史。",
      "items": [
        {
          "drugId": "aspirin",
          "cue": "缺血性胸痛・3 顆 (300mg) 咬碎服用"
        },
        {
          "drugId": "ntg",
          "cue": "缺血性胸痛・舌下 1 顆，每 5 分鐘（最多 3 顆）"
        },
        {
          "drugId": "brilinta",
          "cue": "缺血性胸痛、STEMI・需 MD 線上醫導・2 顆 (180mg)"
        }
      ]
    },
    {
      "id": "dyspnea",
      "title": "呼吸喘／哮鳴／喘鳴",
      "subtitle": "肺水腫、氣喘 COPD、過敏喘鳴",
      "icon": "lungs",
      "accent": "#0E7490",
      "triageNote": "務必先鑑別原因：心因性肺水腫用 NTG（禁用 Berotec/Ventolin）；支氣管哮鳴用 Berotec/Ventolin；過敏喘鳴改用 IM 腎上腺素。",
      "items": [
        {
          "drugId": "ntg",
          "cue": "心因性・急性肺水腫（舌下，最多 3 顆）"
        },
        {
          "drugId": "berotec",
          "cue": "呼吸喘且出現哮鳴聲、可配合使用（T2 協助）"
        },
        {
          "drugId": "ventolin",
          "cue": "哮鳴無法用 Berotec，或使用呼吸輔助肌且 SpO2 <90%（1–8 歲或 <40kg 減半）"
        },
        {
          "drugId": "epinephrine-anaphylaxis",
          "cue": "過敏引起之喘鳴聲／休克（成人 IM 半支 0.5mg）"
        }
      ]
    },
    {
      "id": "ohca",
      "title": "無呼吸心跳（OHCA）",
      "subtitle": "CPR 心肺復甦急救",
      "icon": "bolt",
      "accent": "#1F2937",
      "triageNote": "務必記錄每次給藥時間以利醫院交班；切勿與過敏休克 IM 劑量混淆。",
      "items": [
        {
          "drugId": "epinephrine-ohca",
          "cue": "心肺功能停止急救・IV 推注 1 支 (1mg)，每 3–5 分鐘"
        },
        {
          "drugId": "amiodarone",
          "cue": "心肺復甦電擊 3 次後考慮・第 1 次 300mg / 第 2 次 150mg"
        }
      ]
    },
    {
      "id": "trauma",
      "title": "外傷出血／劇痛／受困",
      "subtitle": "創傷休克、骨折疼痛、肢體夾困",
      "icon": "bandage",
      "accent": "#1565C0",
      "triageNote": "先處理大出血壓迫／止血帶與 ABC；外傷止痛須確認 GCS ≧14 且無頭部創傷。",
      "items": [
        {
          "drugId": "transamin",
          "cue": "無法止血帶／壓迫止血之創傷出血（SBP <90mmHg 或 HR ≥120、3 小時內）／產後出血休克"
        },
        {
          "drugId": "tramadol",
          "cue": "急性外傷疼痛 6–10 分・年齡 ≥18 歲、GCS ≥14 且無頭部創傷（IM 僅打半支 50mg/1ml）"
        },
        {
          "drugId": "sodium-bicarbonate",
          "cue": "肢體遭夾且預期受困達 4 小時・需 MD 線上醫導"
        }
      ]
    },
    {
      "id": "seizure",
      "title": "抽搐／癲癇",
      "subtitle": "持續抽搐且意識未恢復",
      "icon": "wave",
      "accent": "#2E7D32",
      "triageNote": "給藥後須密切注意呼吸狀態；年齡 ≥70 歲劑量減半（2.5mg）。",
      "items": [
        {
          "drugId": "midazolam-seizure",
          "cue": "抽搐 >5 分鐘或 5 分鐘抽搐 2 次且意識未恢復・IM（≥18 歲 1 支／≥70 歲半支）"
        }
      ]
    },
    {
      "id": "hypoglycemia",
      "title": "低血糖／意識改變",
      "subtitle": "血糖 <60mg/dl 或顯示 Low",
      "icon": "drop",
      "accent": "#2E7D32",
      "triageNote": "先測血糖確認 <60mg/dl 或 Low；意識改變須同步排查腦傷、中風、缺氧與休克。",
      "items": [
        {
          "drugId": "d50w",
          "cue": "血糖值 <60mg/dl 或顯示 Low・成人 IV 2 支 (40ml)／兒童 D10W 5ml/kg"
        }
      ]
    },
    {
      "id": "bradycardia",
      "title": "心跳過慢（<50）",
      "subtitle": "不穩定心搏過緩",
      "icon": "pulse",
      "accent": "#C62828",
      "triageNote": "確認為「不穩定」心搏過緩、執行 ECG 並同步準備 TCP。",
      "items": [
        {
          "drugId": "atropine-cardiac",
          "cue": "心跳 <50 次/分鐘且不穩定心搏過緩・IV 1 支 (1mg)，每 3–5 分鐘最多 3 次"
        }
      ]
    },
    {
      "id": "anaphylaxis",
      "title": "過敏性休克",
      "subtitle": "過敏引起之喘鳴聲或休克",
      "icon": "shield",
      "accent": "#B45309",
      "triageNote": "給藥途徑為肌肉注射（IM），非 OHCA 靜脈推注；給藥前先監測心律。",
      "items": [
        {
          "drugId": "epinephrine-anaphylaxis",
          "cue": "過敏引起之喘鳴聲／休克・成人 IM 半支 (0.5mg)／小兒 0.01mg/kg（稀釋上限 3ml）"
        }
      ]
    },
    {
      "id": "dai",
      "title": "藥物輔助插管（DAI）",
      "subtitle": "僅限受過 DAI 訓練之 TPS",
      "icon": "tube",
      "accent": "#4338CA",
      "triageNote": "皆須先取得線上醫導與家屬同意，並依插管前 5 分 → 2 分（擇一）→ 1 分時序準備。",
      "items": [
        {
          "drugId": "atropine-dai",
          "cue": "插管前 5 分鐘・DAI 前驅藥物（醫導＋家屬同意＋DAI 訓・0.01mg/kg 最低 0.1mg）"
        },
        {
          "drugId": "midazolam-dai",
          "cue": "插管前 2 分鐘・DAI 鎮靜，適用腦傷、與 Ketamine 擇一（醫導＋家屬同意＋DAI 訓）"
        },
        {
          "drugId": "ketamine-dai",
          "cue": "插管前 2 分鐘・適用血壓低、與 Midazolam 擇一（醫導＋家屬同意＋DAI 訓）"
        },
        {
          "drugId": "succinylcholine-dai",
          "cue": "插管前 1 分鐘・1–2mg/kg IV（醫導＋家屬同意＋DAI 訓）"
        }
      ]
    }
  ],
  "drugs": [
    {
      "id": "aspirin",
      "page": 3,
      "code": "1-Aspirin",
      "category": "cardiac",
      "names": {
        "en": "Aspirin",
        "altEn": "",
        "zh": "阿斯匹靈"
      },
      "purpose": "止痛、抗血小板凝集",
      "spec": "100mg/顆",
      "route": "口服（咬碎）",
      "routeTag": "PO",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "缺血性胸痛",
      "contraindications": [
        "藥物過敏",
        "貧血／凝血缺陷／服用抗凝血劑",
        "不明出血點／瘀血",
        "疑似主動脈剝離或消化道出血",
        "顱內出血病史"
      ],
      "assessment": [
        "確認缺血性胸痛"
      ],
      "confirmContraindications": [
        "詢問是否有禁忌症"
      ],
      "administration": [
        "給患者 3 顆 (300mg) 咬碎服用"
      ],
      "precautions": [
        "須做 12 Lead ECG",
        "須雙側肢體脈壓差 <20mmHg"
      ],
      "highlights": {
        "dose": "3 顆 (300mg) 咬碎",
        "interval": "單次服用",
        "maxDose": "300mg"
      },
      "repeatRule": {
        "maxCount": 1,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "3 顆 (300mg)"
      },
      "calculator": null,
      "photo": "./assets/drugs/01-aspirin.jpg",
      "keywords": [
        "aspirin",
        "阿斯匹靈",
        "胸痛",
        "缺血性胸痛",
        "心梗",
        "acs",
        "stemi",
        "咬碎",
        "300mg",
        "抗血小板"
      ]
    },
    {
      "id": "atropine-cardiac",
      "page": 4,
      "code": "2-Atropine",
      "category": "cardiac",
      "names": {
        "en": "Atropine",
        "altEn": "",
        "zh": "阿托品"
      },
      "purpose": "抑制副交感神經、加速心率",
      "spec": "1 Amp = 1mg",
      "route": "靜脈推注 (IV)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": "atropine",
      "duplicateWarning": "同藥異用提醒：此頁為「心搏過緩（IV 1 支 1mg）」；DAI 插管前驅請切換至「Atropine（DAI，0.01mg/kg）」。",
      "indicationShort": "心跳 <50 次/分鐘・不穩定心搏過緩",
      "contraindications": [
        "對此藥過敏",
        "給藥已達到最大劑量 (3 mg)"
      ],
      "assessment": [
        "心跳 <50 次/分鐘",
        "確認不穩定心搏過緩"
      ],
      "confirmContraindications": [
        "詢問是否有禁忌症"
      ],
      "administration": [
        "靜脈推注",
        "1 次 1 支，最多 3 次",
        "每 3–5 分鐘重複給予"
      ],
      "precautions": [
        "記得做 ECG",
        "準備 TCP"
      ],
      "highlights": {
        "dose": "1 支 (1mg) IV 推注",
        "interval": "每 3–5 分鐘",
        "maxDose": "最多 3 次 (3mg)"
      },
      "repeatRule": {
        "maxCount": 3,
        "intervalMin": 3,
        "intervalMax": 5,
        "unit": "1 支 (1mg IV)"
      },
      "calculator": null,
      "photo": "./assets/drugs/02-atropine-cardiac.jpg",
      "keywords": [
        "atropine",
        "阿托品",
        "心搏過緩",
        "心跳慢",
        "心跳過慢",
        "50",
        "tcp",
        "ecg",
        "iv",
        "1mg"
      ]
    },
    {
      "id": "brilinta",
      "page": 5,
      "code": "3-Brilinta",
      "category": "cardiac",
      "names": {
        "en": "Brilinta",
        "altEn": "Ticagrelor",
        "zh": "百無凝"
      },
      "purpose": "抗血小板凝集",
      "spec": "1 顆 = 90mg",
      "route": "口服 (PO)",
      "routeTag": "PO",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": true,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "缺血性胸痛、STEMI（需 MD 線上醫導）",
      "contraindications": [
        "藥物過敏",
        "貧血／凝血缺陷／服用抗凝血劑",
        "不明出血點／瘀血",
        "疑似主動脈剝離或消化道出血",
        "顱內出血病史",
        "嚴重肝功能不全"
      ],
      "assessment": [
        "確認缺血性胸痛",
        "STEMI"
      ],
      "confirmContraindications": [
        "詢問是否有禁忌症"
      ],
      "administration": [
        "MD 線上確認指導",
        "2 顆 (180mg) 口服"
      ],
      "precautions": [
        "送醫持續 ECG 監測",
        "送往心導管醫院"
      ],
      "highlights": {
        "dose": "2 顆 (180mg) 口服",
        "interval": "需 MD 線上確認指導",
        "maxDose": "180mg"
      },
      "repeatRule": {
        "maxCount": 1,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "2 顆 (180mg)"
      },
      "calculator": null,
      "photo": "./assets/drugs/03-brilinta.jpg",
      "keywords": [
        "brilinta",
        "ticagrelor",
        "百無凝",
        "胸痛",
        "stemi",
        "心導管",
        "抗血小板",
        "醫導",
        "180mg"
      ]
    },
    {
      "id": "ntg",
      "page": 6,
      "code": "4-NTG",
      "category": "cardiac",
      "names": {
        "en": "Nitrostat",
        "altEn": "NTG",
        "zh": "耐絞寧"
      },
      "purpose": "擴張（鬆弛）血管、增加冠狀動脈血流",
      "spec": "1 顆 = 0.6mg",
      "route": "舌下含服 (SL)",
      "routeTag": "SL",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "缺血性胸痛／急性肺水腫",
      "contraindications": [
        "收縮壓 <90mmHg",
        "脈搏 <50 次/分鐘",
        "48 小時內服用壯陽藥者",
        "對 NTG 過敏者",
        "右心衰竭"
      ],
      "assessment": [
        "確認缺血性胸痛",
        "確認急性肺水腫"
      ],
      "confirmContraindications": [
        "詢問是否有禁忌症",
        "確認是否服用到最大劑量"
      ],
      "administration": [
        "舌下，勿吞食",
        "每 5 分鐘使用 1 次",
        "到院前最多服用 3 顆（含患者自服）"
      ],
      "precautions": [
        "開瓶後保存 6 個月"
      ],
      "highlights": {
        "dose": "1 顆 (0.6mg) 舌下勿吞",
        "interval": "每 5 分鐘",
        "maxDose": "最多 3 顆（含患者自服）"
      },
      "repeatRule": {
        "maxCount": 3,
        "intervalMin": 5,
        "intervalMax": 5,
        "unit": "1 顆 (0.6mg 舌下)"
      },
      "calculator": null,
      "photo": "./assets/drugs/04-ntg.jpg",
      "keywords": [
        "ntg",
        "nitrostat",
        "耐絞寧",
        "胸痛",
        "急性肺水腫",
        "呼吸喘",
        "心因性",
        "舌下",
        "壯陽藥",
        "0.6mg"
      ]
    },
    {
      "id": "sodium-bicarbonate",
      "page": 7,
      "code": "1-Sodium Bicarbonate",
      "category": "trauma",
      "names": {
        "en": "Sodium Bicarbonate",
        "altEn": "NaHCO3",
        "zh": "碳酸氫鈉"
      },
      "purpose": "預防橫紋肌溶解導致的急性腎衰竭",
      "spec": "1 amp = 20 ml = 1400mg",
      "route": "靜脈滴注 (IV Drip)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": true,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "肢體遭夾且預期受困達 4 小時（需 MD 線上醫導）",
      "contraindications": [
        "不可與鈣製劑混用"
      ],
      "assessment": [
        "肢體遭夾且預期受困時間達 4 小時"
      ],
      "confirmContraindications": [
        "不可與鈣製劑混用"
      ],
      "administration": [
        "MD 線上確認指導",
        "抽 2 支加入 N/S 500ml",
        "IV 滴注 30 分鐘（每秒 5 滴）"
      ],
      "precautions": [
        "應考慮接上生理監視器",
        "腎功能異常患者須謹慎使用"
      ],
      "highlights": {
        "dose": "2 支 + N/S 500ml",
        "interval": "IV 滴注 30 分鐘（5 滴/秒）",
        "maxDose": "需 MD 線上確認指導"
      },
      "repeatRule": {
        "maxCount": null,
        "intervalMin": 30,
        "intervalMax": 30,
        "unit": "2 支 + N/S 500ml"
      },
      "calculator": null,
      "photo": "./assets/drugs/05-sodium-bicarbonate.jpg",
      "keywords": [
        "sodium bicarbonate",
        "nahco3",
        "碳酸氫鈉",
        "受困",
        "夾困",
        "壓砸傷",
        "橫紋肌溶解",
        "創傷",
        "醫導"
      ]
    },
    {
      "id": "tramadol",
      "page": 8,
      "code": "2-Tramadol",
      "category": "trauma",
      "names": {
        "en": "Tramtor",
        "altEn": "Tramadol",
        "zh": "頓痛特"
      },
      "purpose": "止痛",
      "spec": "1 amp = 2 ml = 100mg",
      "route": "緩慢肌肉注射 (IM)",
      "routeTag": "IM",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "halfDoseAlert": "僅打半支 (1ml / 50mg)",
      "indicationShort": "急性外傷疼痛 6–10 分（≥18 歲、GCS ≥14 且無頭部創傷）",
      "contraindications": [
        "對此藥或鴉片類藥物過敏",
        "孕婦"
      ],
      "assessment": [
        "年齡 ≧18 歲",
        "急性外傷引起疼痛",
        "GCS ≧14 且無頭部創傷",
        "疼痛指數評估為 6–10 分"
      ],
      "confirmContraindications": [
        "對此藥或鴉片類藥物過敏",
        "孕婦"
      ],
      "administration": [
        "1. 緩慢肌肉注射",
        "2. 打 50mg (1 ml)（每支為 2ml/100mg，僅施打半支）"
      ],
      "precautions": [
        "可能出現頭暈、噁心及嘔吐等副作用"
      ],
      "highlights": {
        "dose": "50mg (1 ml，半支) IM",
        "interval": "緩慢肌肉注射",
        "maxDose": "50mg"
      },
      "repeatRule": {
        "maxCount": 1,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "半支 50mg (1ml IM)"
      },
      "calculator": null,
      "photo": "./assets/drugs/06-tramadol.jpg",
      "keywords": [
        "tramadol",
        "tramtor",
        "頓痛特",
        "止痛",
        "外傷",
        "疼痛",
        "骨折",
        "創傷",
        "im",
        "50mg"
      ]
    },
    {
      "id": "transamin",
      "page": 9,
      "code": "3-Transamin",
      "category": "trauma",
      "names": {
        "en": "Tranexamic Acid",
        "altEn": "Transamin / TXA",
        "zh": "斷血炎"
      },
      "purpose": "止血抗過敏、抗炎症",
      "spec": "1 amp = 5 ml = 250mg",
      "route": "靜脈滴注 (IV Drip)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "無法止血帶／壓迫止血之創傷出血（SBP <90mmHg 或 HR ≥120、3 小時內）／產後出血休克",
      "contraindications": [
        "正在接受 (Thrombin) 凝血酶給藥的患者",
        "過去對此藥（Transamin）有過敏史"
      ],
      "assessment": [
        "無法經止血帶或壓迫止血之創傷性出血",
        "收縮壓 <90mmHg 或心跳 ≥120 次/分鐘",
        "創傷發生 3 小時以內"
      ],
      "confirmContraindications": [
        "正在接受 (Thrombin) 凝血酶給藥的患者",
        "過去對 Transamin 有過敏史"
      ],
      "administration": [
        "抽 4 支 (1000mg) 加入 N/S 100ml",
        "每秒 3 滴，滴注 10 分鐘"
      ],
      "precautions": [
        "產後發生出血性休克，可給予 Transamin"
      ],
      "highlights": {
        "dose": "4 支 (1000mg) + N/S 100ml",
        "interval": "滴注 10 分鐘（3 滴/秒）",
        "maxDose": "1000mg"
      },
      "repeatRule": {
        "maxCount": 1,
        "intervalMin": 10,
        "intervalMax": 10,
        "unit": "4 支 (1000mg) + N/S 100ml"
      },
      "calculator": null,
      "photo": "./assets/drugs/07-transamin.jpg",
      "keywords": [
        "transamin",
        "tranexamic acid",
        "transamic",
        "txa",
        "斷血炎",
        "出血",
        "創傷",
        "休克",
        "產後出血",
        "1000mg"
      ]
    },
    {
      "id": "epinephrine-ohca",
      "page": 10,
      "code": "1-腎上腺素",
      "category": "ohca",
      "names": {
        "en": "Epinephrine",
        "altEn": "Adrenaline",
        "zh": "腎上腺素"
      },
      "purpose": "增加腦部、心臟灌流，提高 CPR 成功率",
      "spec": "1 Amp = 1mg",
      "route": "靜脈推注 (IV)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": "epinephrine",
      "duplicateWarning": "高風險途徑區分：此頁為「OHCA 心肺停止（IV 推注 1 支 1mg）」；過敏性休克請改看「Epinephrine（過敏休克 IM 半支 0.5mg）」。",
      "indicationShort": "心肺功能停止之急救（OHCA・IV 推注 1 支 1mg）",
      "contraindications": [
        "無特殊禁忌症"
      ],
      "assessment": [
        "用於心肺功能停止之急救"
      ],
      "confirmContraindications": [
        "無"
      ],
      "administration": [
        "靜脈推注 1 支",
        "每 3–5 分鐘重複注射"
      ],
      "precautions": [
        "心肺復甦時，使用高劑量不會更有效",
        "紀錄給藥時間，以利醫院交班"
      ],
      "highlights": {
        "dose": "1 支 (1mg) IV 推注",
        "interval": "每 3–5 分鐘重複",
        "maxDose": "紀錄給藥時間供交班"
      },
      "repeatRule": {
        "maxCount": null,
        "intervalMin": 3,
        "intervalMax": 5,
        "unit": "1 支 (1mg IV)"
      },
      "calculator": null,
      "photo": "./assets/drugs/08-epinephrine-ohca.jpg",
      "keywords": [
        "epinephrine",
        "adrenaline",
        "腎上腺素",
        "ohca",
        "cpr",
        "心肺停止",
        "無呼吸心跳",
        "強心針",
        "iv",
        "1mg"
      ]
    },
    {
      "id": "amiodarone",
      "page": 11,
      "code": "2-Amiodarone",
      "category": "ohca",
      "names": {
        "en": "Cordarone",
        "altEn": "Amiodarone",
        "zh": "臟得樂"
      },
      "purpose": "抗心律不整",
      "spec": "1 Amp = 3cc = 150mg",
      "route": "靜脈推注 (IV)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "心肺復甦電擊 3 次後考慮使用",
      "contraindications": [
        "無特殊禁忌症"
      ],
      "assessment": [
        "心肺復甦時，電擊 3 次後，考慮使用"
      ],
      "confirmContraindications": [
        "無特殊禁忌症"
      ],
      "administration": [
        "靜脈推注 2 次",
        "第 1 次劑量：300mg (2 支)",
        "第 2 次劑量：150mg (1 支)"
      ],
      "precautions": [
        "紀錄給藥時間，以利醫院交班"
      ],
      "highlights": {
        "dose": "第 1 次 300mg(2支)／第 2 次 150mg(1支)",
        "interval": "電擊 3 次後考慮",
        "maxDose": "最多 2 次 (共 450mg)"
      },
      "repeatRule": {
        "maxCount": 2,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "次",
        "stepLabels": [
          "300mg (2 支) IV",
          "150mg (1 支) IV"
        ]
      },
      "calculator": null,
      "photo": "./assets/drugs/09-amiodarone.jpg",
      "keywords": [
        "amiodarone",
        "cordarone",
        "臟得樂",
        "ohca",
        "cpr",
        "vf",
        "vt",
        "電擊",
        "抗心律不整",
        "300mg",
        "150mg"
      ]
    },
    {
      "id": "d50w",
      "page": 12,
      "code": "1-D50W",
      "category": "other",
      "names": {
        "en": "Vitagen",
        "altEn": "50% Glucose / D50W",
        "zh": "美達研"
      },
      "purpose": "提升血糖",
      "spec": "1 vial = 20ml",
      "route": "靜脈推注 (IV)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "血糖值 <60mg/dl 或顯示 Low",
      "contraindications": [
        "無特殊禁忌症"
      ],
      "assessment": [
        "血糖值 <60mg/dl 或顯示 low"
      ],
      "confirmContraindications": [
        "無特殊禁忌症"
      ],
      "administration": [
        "靜脈推注",
        "2 支 (40ml)"
      ],
      "precautions": [
        "兒童劑量：D10W (5ml/kg)",
        "配製方式：20cc 空針抽 D50W 4cc，再抽 N/S 抽滿至 20cc 刻度"
      ],
      "highlights": {
        "dose": "成人 2 支 (40ml) IV",
        "interval": "兒童 D10W 5ml/kg",
        "maxDose": "依血糖重測"
      },
      "repeatRule": {
        "maxCount": null,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "2 支 (40ml IV)"
      },
      "calculator": {
        "type": "d10w_pediatric",
        "title": "兒童 D10W 體重劑量計算機",
        "formulaText": "D10W = 5 ml/kg（配製：20cc 空針抽 D50W 4cc + N/S 抽滿至 20cc 刻度）",
        "pediatricWarnKg": 40
      },
      "photo": "./assets/drugs/10-d50w.jpg",
      "keywords": [
        "d50w",
        "d10w",
        "vitagen",
        "glucose",
        "美達研",
        "血糖",
        "低血糖",
        "low",
        "意識改變",
        "兒童"
      ]
    },
    {
      "id": "berotec",
      "page": 13,
      "code": "2-Berotec",
      "category": "other",
      "names": {
        "en": "Fenoterol",
        "altEn": "Berotec",
        "zh": "備勞喘"
      },
      "purpose": "使支氣管擴張",
      "spec": "1 puff = 100mcg",
      "route": "噴霧吸入 (MDI)",
      "routeTag": "INH",
      "roles": {
        "t2": "assist",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "呼吸喘且出現哮鳴聲・可配合使用（T2 協助）",
      "contraindications": [
        "對此藥過敏",
        "心因性呼吸窘迫患者",
        "心搏過速（心跳過速）"
      ],
      "assessment": [
        "呼吸喘且呼吸音出現哮鳴聲",
        "可以配合使用的病患"
      ],
      "confirmContraindications": [
        "對此藥過敏",
        "心因性呼吸窘迫患者",
        "心跳過速"
      ],
      "administration": [
        "噴霧劑按 2 下",
        "每下間隔 1 分鐘",
        "記得使用吸嘴"
      ],
      "precautions": [
        "T2 為協助患者使用",
        "20 分鐘未改善，可重複使用"
      ],
      "highlights": {
        "dose": "按 2 下（每下間隔 1 分鐘）",
        "interval": "20 分鐘未改善可重複",
        "maxDose": "T2 僅為協助患者使用"
      },
      "repeatRule": {
        "maxCount": null,
        "intervalMin": 20,
        "intervalMax": 20,
        "unit": "2 下 (MDI)"
      },
      "calculator": null,
      "photo": "./assets/drugs/11-berotec.jpg",
      "keywords": [
        "berotec",
        "fenoterol",
        "備勞喘",
        "呼吸喘",
        "哮鳴",
        "氣喘",
        "copd",
        "噴霧",
        "吸嘴",
        "t2",
        "協助"
      ]
    },
    {
      "id": "ventolin",
      "page": 14,
      "code": "3-Ventolin",
      "category": "other",
      "names": {
        "en": "Salbutamol",
        "altEn": "Ventolin",
        "zh": "泛得林"
      },
      "purpose": "使支氣管擴張",
      "spec": "1 vial = 2.5ml = 5mg",
      "route": "氣霧面罩吸入 (NEB)",
      "routeTag": "NEB",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": null,
      "duplicateWarning": null,
      "halfDoseAlert": "1–8歲或<40kg 減半",
      "indicationShort": "哮鳴無法用 Berotec，或使用呼吸輔助肌且 SpO2 <90%",
      "contraindications": [
        "對此藥過敏",
        "心因性呼吸窘迫患者"
      ],
      "assessment": [
        "呼吸有哮鳴聲且無法使用 Berotec",
        "使用呼吸輔助肌且 SpO2 <90%"
      ],
      "confirmContraindications": [
        "對此藥過敏",
        "心因性呼吸窘迫患者"
      ],
      "administration": [
        "1 支加入氣霧杯",
        "N/S 倒入 4mL",
        "氣霧面罩 O2 調至 6L/min"
      ],
      "precautions": [
        "年齡 1–8 歲或體重 <40kg 劑量減半"
      ],
      "highlights": {
        "dose": "1 支 + N/S 4mL（O2 6L/min）",
        "interval": "1–8 歲或 <40kg 劑量減半",
        "maxDose": "依呼吸狀態評估"
      },
      "repeatRule": {
        "maxCount": null,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "氣霧（成人 1 支／兒童減半）"
      },
      "calculator": null,
      "photo": "./assets/drugs/12-ventolin.jpg",
      "keywords": [
        "ventolin",
        "salbutamol",
        "泛得林",
        "呼吸喘",
        "哮鳴",
        "氣喘",
        "氣霧",
        "spo2",
        "copd",
        "6l/min"
      ]
    },
    {
      "id": "midazolam-seizure",
      "page": 15,
      "code": "4-Midazolam",
      "category": "other",
      "names": {
        "en": "Dormicum",
        "altEn": "Midazolam",
        "zh": "美得定"
      },
      "purpose": "抗痙攣作用、肌肉鬆弛",
      "spec": "1 Amp = 5mg",
      "route": "肌肉注射 (IM)",
      "routeTag": "IM",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": "midazolam",
      "duplicateWarning": "同藥異用提醒：此頁為「抽搐／癲癇（IM 肌注 5mg / 2.5mg）」；DAI 插管鎮靜（IV）請改看「Midazolam（DAI）」。",
      "halfDoseAlert": "≥70歲打半支 (2.5mg)",
      "indicationShort": "抽搐 >5 分或 5 分內 2 次且意識未恢復（IM・≥70 歲半支）",
      "contraindications": [
        "對 BZD 成分過敏",
        "肝功能不全"
      ],
      "assessment": [
        "抽搐超過 5 分鐘且意識未恢復",
        "5 分鐘抽搐 2 次且意識未恢復"
      ],
      "confirmContraindications": [
        "對 BZD 成分過敏",
        "肝功能不全"
      ],
      "administration": [
        "肌肉注射",
        "年齡 ≧18 歲：5mg (1 支)",
        "年齡 ≧70 歲：2.5mg (半支)",
        "5 分鐘後未改善，可再重複 1 次劑量"
      ],
      "precautions": [
        "最多給 2 次，注意呼吸狀態",
        "孕婦須謹慎使用"
      ],
      "highlights": {
        "dose": "≥18歲 5mg(1支)／≥70歲 2.5mg(半支) IM",
        "interval": "5 分鐘後未改善重複",
        "maxDose": "最多給 2 次"
      },
      "repeatRule": {
        "maxCount": 2,
        "intervalMin": 5,
        "intervalMax": 5,
        "unit": "IM（≥18歲 1支／≥70歲 半支）"
      },
      "calculator": null,
      "photo": "./assets/drugs/13-midazolam-seizure.jpg",
      "keywords": [
        "midazolam",
        "dormicum",
        "domicum",
        "美得定",
        "抽搐",
        "癲癇",
        "痙攣",
        "bzd",
        "im",
        "5mg",
        "2.5mg"
      ]
    },
    {
      "id": "epinephrine-anaphylaxis",
      "page": 16,
      "code": "5-腎上腺素",
      "category": "other",
      "names": {
        "en": "Epinephrine",
        "altEn": "Adrenaline",
        "zh": "腎上腺素"
      },
      "purpose": "過敏引起之休克",
      "spec": "1 Amp = 1mg",
      "route": "肌肉注射 (IM)",
      "routeTag": "IM",
      "roles": {
        "t2": "none",
        "tp": "allowed",
        "tps": "allowed"
      },
      "mdRequired": false,
      "daiOnly": false,
      "duplicateGroup": "epinephrine",
      "duplicateWarning": "高風險途徑區分：此頁為「過敏性休克（IM 肌注半支 0.5mg）」；OHCA 請改看「Epinephrine（OHCA IV 1mg）」。",
      "halfDoseAlert": "成人打半支 (0.5mg)",
      "indicationShort": "過敏引起之喘鳴聲／休克（成人 IM 半支 0.5mg）",
      "contraindications": [
        "無特殊禁忌症（過敏時使用，無絕對禁忌症）"
      ],
      "assessment": [
        "喘鳴聲",
        "休克"
      ],
      "confirmContraindications": [
        "過敏時使用，無絕對禁忌症"
      ],
      "administration": [
        "給藥前監測心律",
        "肌肉注射半支 (0.5mg)",
        "5 分鐘未改善可再給 1 次"
      ],
      "precautions": [
        "小兒劑量 0.01mg/kg（最多 0.3mg）",
        "1 支加 9ml NS 稀釋",
        "每 10 公斤打 1ml，上限 3ml"
      ],
      "highlights": {
        "dose": "成人半支 (0.5mg) IM",
        "interval": "5 分鐘未改善再給 1 次",
        "maxDose": "小兒上限 0.3mg（稀釋液 3ml）"
      },
      "repeatRule": {
        "maxCount": 2,
        "intervalMin": 5,
        "intervalMax": 5,
        "unit": "成人半支 0.5mg IM（小兒依稀釋）"
      },
      "calculator": {
        "type": "epi_pediatric",
        "title": "小兒過敏腎上腺素體重計算機",
        "formulaText": "0.01 mg/kg（最多 0.3mg）；1 支 (1mg) 加 9ml NS 稀釋 → 每 10 公斤打 1ml，上限 3ml",
        "pediatricWarnKg": 35
      },
      "photo": "./assets/drugs/14-epinephrine-anaphylaxis.jpg",
      "keywords": [
        "epinephrine",
        "adrenaline",
        "腎上腺素",
        "過敏",
        "過敏性休克",
        "喘鳴",
        "休克",
        "im",
        "0.5mg",
        "小兒"
      ]
    },
    {
      "id": "atropine-dai",
      "page": 17,
      "code": "6-Atropine",
      "category": "other",
      "names": {
        "en": "Atropine",
        "altEn": "",
        "zh": "阿托品"
      },
      "purpose": "減少呼吸道分泌物、拮抗迷走神經活性",
      "spec": "1 amp = 1mg",
      "route": "靜脈推注 (IV)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "none",
        "tps": "allowed"
      },
      "mdRequired": true,
      "daiOnly": true,
      "daiOrder": 1,
      "daiTiming": "插管前 5 分鐘",
      "duplicateGroup": "atropine",
      "duplicateWarning": "同藥異用提醒：此頁為「DAI 前驅藥物（僅 TPS，0.01mg/kg）」；心搏過緩請改看「Atropine（心臟 1mg）」。",
      "indicationShort": "DAI 前驅（插管前 5 分・限受訓 TPS、需醫導與家屬同意）",
      "contraindications": [
        "對此藥過敏"
      ],
      "assessment": [
        "執行 DAI 程序的前驅藥物",
        "取得醫導與家屬同意",
        "受過 DAI 訓練"
      ],
      "confirmContraindications": [
        "對此藥過敏"
      ],
      "administration": [
        "插管前 5 分鐘使用",
        "靜脈推注",
        "0.01mg/kg、最低施打劑量為 0.1mg"
      ],
      "precautions": [
        "可能會造成口乾、心搏過速、瞳孔放大",
        "有氣喘、青光眼、肝腎疾病須審慎使用"
      ],
      "highlights": {
        "dose": "0.01mg/kg IV（最低 0.1mg）",
        "interval": "插管前 5 分鐘",
        "maxDose": "僅 TPS（需醫導＋家屬同意）"
      },
      "repeatRule": {
        "maxCount": 1,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "DAI 前驅 IV"
      },
      "calculator": {
        "type": "atropine_dai",
        "title": "DAI Atropine 體重劑量計算機",
        "formulaText": "0.01 mg/kg（最低施打劑量 0.1mg）；手冊未載明安瓿 ml 數，僅提供 mg 換算"
      },
      "photo": "./assets/drugs/15-atropine-dai.jpg",
      "keywords": [
        "atropine",
        "阿托品",
        "dai",
        "插管",
        "前驅",
        "tps",
        "醫導",
        "0.01mg/kg"
      ]
    },
    {
      "id": "midazolam-dai",
      "page": 18,
      "code": "7-Midazolam",
      "category": "other",
      "names": {
        "en": "Dormicum",
        "altEn": "Midazolam",
        "zh": "美得定"
      },
      "purpose": "鎮靜、睡眠誘導、肌肉鬆弛及抗痙攣",
      "spec": "1 amp = 5mg",
      "route": "靜脈推注 (IV)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "none",
        "tps": "allowed"
      },
      "mdRequired": true,
      "daiOnly": true,
      "daiOrder": 2,
      "daiTiming": "插管前 2 分鐘",
      "duplicateGroup": "midazolam",
      "duplicateWarning": "同藥異用提醒：此頁為「DAI 鎮靜（僅 TPS，IV 0.1–0.3mg/kg）」；抽搐肌注請改看「Midazolam（抽搐 IM）」。",
      "indicationShort": "DAI 鎮靜（插管前 2 分・腦傷、與 Ketamine 擇一・限受訓 TPS、需醫導與家屬同意）",
      "contraindications": [
        "對 BZD 成分過敏",
        "低血壓"
      ],
      "assessment": [
        "執行 DAI 程序的鎮靜藥物",
        "取得醫導與家屬同意",
        "受過 DAI 訓練"
      ],
      "confirmContraindications": [
        "詢問是否有禁忌症"
      ],
      "administration": [
        "插管前 2 分鐘使用",
        "靜脈推注，0.1–0.3mg/kg",
        "最大劑量為 5mg"
      ],
      "precautions": [
        "與 Ketamine 擇一使用",
        "適用腦傷患者",
        "可能會造成呼吸抑制、血壓低，休克病人須審慎使用"
      ],
      "highlights": {
        "dose": "0.1–0.3mg/kg IV（最大 5mg）",
        "interval": "插管前 2 分鐘",
        "maxDose": "上限 5mg（與 Ketamine 擇一）"
      },
      "repeatRule": {
        "maxCount": 1,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "DAI IV"
      },
      "calculator": {
        "type": "midazolam_dai",
        "title": "DAI Midazolam 體重劑量計算機",
        "formulaText": "0.1–0.3 mg/kg（最大劑量 5mg）；手冊未載明安瓿 ml 數，僅提供 mg 換算"
      },
      "photo": "./assets/drugs/16-midazolam-dai.jpg",
      "keywords": [
        "midazolam",
        "dormicum",
        "domicum",
        "美得定",
        "dai",
        "插管",
        "鎮靜",
        "腦傷",
        "tps",
        "醫導"
      ]
    },
    {
      "id": "ketamine-dai",
      "page": 19,
      "code": "8-Ketamine",
      "category": "other",
      "names": {
        "en": "Ketamine",
        "altEn": "Ketalar",
        "zh": "克太拉"
      },
      "purpose": "鎮靜、麻醉、止痛、肌肉鬆弛",
      "spec": "1 vial = 10cc = 500mg",
      "route": "靜脈推注 (IV)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "none",
        "tps": "allowed"
      },
      "mdRequired": true,
      "daiOnly": true,
      "daiOrder": 2,
      "daiTiming": "插管前 2 分鐘",
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "DAI 程序（插管前 2 分・血壓低、與 Midazolam 擇一・限受訓 TPS、需醫導與家屬同意）",
      "contraindications": [
        "藥物過敏",
        "CHF、青光眼、思覺失調"
      ],
      "assessment": [
        "執行 DAI 程序的肌肉鬆弛劑",
        "取得醫導與家屬同意",
        "受過 DAI 訓練"
      ],
      "confirmContraindications": [
        "詢問是否有禁忌症"
      ],
      "administration": [
        "插管前 2 分鐘使用",
        "靜脈推注，1–2mg/kg"
      ],
      "precautions": [
        "與 Midazolam 擇一使用",
        "適用血壓低患者",
        "可能會造成心搏過速、高血壓",
        "增加顱內壓"
      ],
      "highlights": {
        "dose": "1–2mg/kg IV",
        "interval": "插管前 2 分鐘",
        "maxDose": "與 Midazolam 擇一"
      },
      "repeatRule": {
        "maxCount": 1,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "DAI IV"
      },
      "calculator": {
        "type": "ketamine_dai",
        "title": "DAI Ketamine 體重劑量計算機",
        "formulaText": "1–2 mg/kg（規格 10cc = 500mg，濃度 50mg/ml，同步換算 mg 與 ml）"
      },
      "photo": "./assets/drugs/17-ketamine-dai.jpg",
      "keywords": [
        "ketamine",
        "ketalar",
        "克太拉",
        "dai",
        "插管",
        "低血壓",
        "鎮靜",
        "麻醉",
        "tps",
        "醫導"
      ]
    },
    {
      "id": "succinylcholine-dai",
      "page": 20,
      "code": "9-Succinylcholine",
      "category": "other",
      "names": {
        "en": "Succinylcholine",
        "altEn": "Relaxin",
        "zh": "能弛聖"
      },
      "purpose": "肌肉鬆弛",
      "spec": "1 vial = 500mg",
      "route": "靜脈推注 (IV)",
      "routeTag": "IV",
      "roles": {
        "t2": "none",
        "tp": "none",
        "tps": "allowed"
      },
      "mdRequired": true,
      "daiOnly": true,
      "daiOrder": 3,
      "daiTiming": "插管前 1 分鐘",
      "duplicateGroup": null,
      "duplicateWarning": null,
      "indicationShort": "DAI 程序（插管前 1 分・限受訓 TPS、需醫導與家屬同意）",
      "contraindications": [
        "有惡性高熱病史"
      ],
      "assessment": [
        "執行 DAI 程序的鎮靜藥物",
        "取得醫導與家屬同意",
        "受過 DAI 訓練"
      ],
      "confirmContraindications": [
        "詢問是否有禁忌症"
      ],
      "administration": [
        "插管前 1 分鐘使用",
        "靜脈推注，1–2mg/kg"
      ],
      "precautions": [
        "可能會造成惡性高熱、心跳變慢、眼壓升高、注射部位疼痛、高血鉀",
        "在末期腎病患或已知高血鉀的病人身上應謹慎使用",
        "若患者患有重症肌無力則藥物作用會延長應謹慎使用"
      ],
      "highlights": {
        "dose": "1–2mg/kg IV",
        "interval": "插管前 1 分鐘",
        "maxDose": "僅 TPS（需醫導＋家屬同意）"
      },
      "repeatRule": {
        "maxCount": 1,
        "intervalMin": null,
        "intervalMax": null,
        "unit": "DAI IV"
      },
      "calculator": {
        "type": "succinylcholine_dai",
        "title": "DAI Succinylcholine 體重劑量計算機",
        "formulaText": "1–2 mg/kg（粉劑 1 vial = 500mg，手冊未載明泡製濃度，僅提供 mg 換算）"
      },
      "photo": "./assets/drugs/18-succinylcholine-dai.jpg",
      "keywords": [
        "succinylcholine",
        "relaxin",
        "能弛聖",
        "dai",
        "插管",
        "肌肉鬆弛",
        "惡性高熱",
        "高血鉀",
        "tps",
        "醫導"
      ]
    }
  ]
};
