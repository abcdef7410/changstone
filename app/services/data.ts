export type Service = { slug: string; title: string; intro: string; works: string[]; steps: string[]; faq: string[][]; caseSlug: string; photoIndex: number; articleSlugs: string[]; photoNote?: string };
export const services: Service[] = [
  {
    "slug": "landscape",
    "title": "景觀小土木工程施工",
    "intro": "配合營造廠、建設公司及設計團隊，施作建案景觀中的花台、戶外鋪面、基地整地、基礎及排水等土木工項。",
    "works": [
      "景觀花台、矮牆及相關基礎",
      "高壓磚與戶外鋪面",
      "基地整地與回填",
      "景觀排水、陰井及界面配合"
    ],
    "steps": [
      "核對標單、圖說、施作界面與工期",
      "確認標高、排水坡向及地下管線",
      "依工項安排土方、基礎、排水與鋪面施工",
      "依約查驗、紀錄及復原"
    ],
    "faq": [
      [
        "如何估算景觀小土木工程費用？",
        "應分列土方、基礎、鋪面、花台、排水與清運，依設計規格、施工數量及現場動線評估。"
      ],
      [
        "可以配合營造廠分包嗎？",
        "可提供圖說、標單、施工位置與工期，依工程界面、付款條件與現場條件討論合作。"
      ]
    ],
    "caseSlug": "hsinchu-biomedical",
    "photoIndex": 0,
    "articleSlugs": [
      "landscape-scope",
      "earthwork-quantity"
    ]
  },
  {
    "slug": "drainage",
    "title": "RC水溝與基地排水工程",
    "intro": "提供建案、工廠及既有基地排水改善的現況評估與施工合作，包含RC水溝、陰井、明溝及既有排水設施銜接。",
    "works": [
      "RC排水溝與明溝",
      "陰井與集水設施",
      "既有水溝修復及銜接",
      "排水管線配合與回填"
    ],
    "steps": [
      "核對集水範圍、出水口與設計標高",
      "確認既有管線、開挖安全及施工動線",
      "依圖說完成基礎、鋼筋、模板與混凝土等工序",
      "確認高程、通水條件及復原範圍"
    ],
    "faq": [
      [
        "RC水溝能只用每米單價估算嗎？",
        "初步比較可用每米價格，但正式報價應核對斷面、鋼筋混凝土、開挖回填、蓋板及清運等範圍。"
      ],
      [
        "工廠積水是否加設水溝就能解決？",
        "需要先查明排水瓶頸、集水量、出口及既有排水能力，避免將積水轉移到其他位置。"
      ]
    ],
    "caseSlug": "hsinchu-biomedical",
    "photoIndex": 4,
    "articleSlugs": [
      "rc-drain-cost",
      "factory-drainage"
    ]
  },
  {
    "slug": "soil-water-conservation",
    "title": "水土保持工程",
    "intro": "配合核定水土保持計畫及施工圖說，確認工程範圍、施工工序與查驗要求，提供北部地區水保工程施工合作。",
    "works": [
      "核定水保計畫內的土木設施施工",
      "施工期間排水及防災設施配合",
      "土方開挖、回填及周邊復原",
      "施工紀錄與查驗配合"
    ],
    "steps": [
      "核對核定計畫、施工圖與工程範圍",
      "確認地質、地下水與施工安全條件",
      "依核定圖說與工序安排施工",
      "配合查驗、紀錄與設施維護交付"
    ],
    "faq": [
      [
        "水保工程可以自行變更設計嗎？",
        "涉及核定圖說或設計變更時，應先由相關專業人員確認並依法辦理，不能以施工便利為由直接變更。"
      ],
      [
        "需要提供什麼資料才能估價？",
        "核定圖說、數量表、施工位置、預計工期、開挖及清運限制，以及查驗要求。"
      ]
    ],
    "caseSlug": "site-drainage",
    "photoIndex": 1,
    "articleSlugs": [
      "soil-water-cost"
    ],
    "photoNote": "相關土木施工經驗參考，非本案水保核定或完工證明。"
  },
  {
    "slug": "earthwork",
    "title": "基地整地與土方工程施工",
    "intro": "評估建案、廠辦及景觀工程配合的開挖、整地、回填、土方調運與地坪復原需求，依圖說與現場條件安排施工。",
    "works": [
      "基地開挖及整地",
      "邊坡整形與土方調運",
      "回填及壓實配合",
      "剩餘土石方合法處理及地坪復原評估"
    ],
    "steps": [
      "確認原地形、設計標高與開挖邊界",
      "區分原方、鬆方、回填與外運數量",
      "確認施工機具、道路與合法去化條件",
      "依圖說分段施作並核對實際數量"
    ],
    "faq": [
      [
        "開挖量就是清運量嗎？",
        "不一定；需考慮可回填量、鬆脹、壓實、材料適用性及計量基準，清運依實際約定計算。"
      ],
      [
        "土方工程為什麼需要現勘？",
        "機具進出、地下設施、土質、含水量與外運條件都可能影響施工及費用。"
      ]
    ],
    "caseSlug": "hsinchu-biomedical",
    "photoIndex": 1,
    "articleSlugs": [
      "earthwork-quantity",
      "landscape-scope"
    ]
  },
  {
    "slug": "special-civil",
    "title": "特殊土木工程與工廠修繕評估",
    "intro": "針對工廠、廠辦與既有基地的排水、地坪、局部結構及重車通行等特殊需求，先確認現場條件與設計責任，再評估工程合作。",
    "works": [
      "工廠排水及既有設施修繕",
      "局部地坪與土木設施改善",
      "跨渠橋版、橋涵與重車通行工程可行性評估",
      "配合專業設計及核定圖說的施工"
    ],
    "steps": [
      "現勘與釐清使用荷重、既有結構及損壞情形",
      "確認設計、許可、管線及水路等界面",
      "依專業評估及圖說確認工法與施工範圍",
      "評估營運不中斷、安全及交付條件"
    ],
    "faq": [
      [
        "重車跨越水路可以直接用混凝土版加蓋嗎？",
        "不可只按跨距或車重套用版厚；應確認荷重、支承、地基、水路權責、通洪與結構安全，依設計及許可辦理。"
      ],
      [
        "工廠修繕可以分區施工嗎？",
        "需依生產動線、停工窗口、安全隔離與現場條件評估分區及施工工序。"
      ]
    ],
    "caseSlug": "site-drainage",
    "photoIndex": 0,
    "articleSlugs": [
      "heavy-vehicle-crossing",
      "factory-drainage"
    ],
    "photoNote": "既有排水土木施工照片，並非跨渠重車橋版完工案例。"
  }
];

export const detentionBasinService = {
  title: "RC滯洪池工程",
  intro: "依設計圖說施作RC滯洪池的開挖、鋼筋、模板、混凝土及進出流設施，並確認後續檢查與清淤空間。",
  href: "/detention-basin",
};

// 首頁、文章服務連結及網站地圖共用同一份服務清單。
export const serviceLinks = [
  detentionBasinService,
  ...services.map(({ slug, title, intro }) => ({
    title,
    intro,
    href: `/services/${slug}`,
  })),
  {
    title: "防潮石膏磚隔間工程",
    intro: "住宅、商辦、廠辦及室內隔間施工，重視放樣、接縫與收邊。",
    href: "/gypsum",
  },
];
