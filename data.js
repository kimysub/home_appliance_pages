/*
 * 이 파일만 고치면 페이지 내용이 바뀝니다.
 * - 아래 예시 항목은 모두 자리표시용이에요. 실제 제품으로 바꿔 주세요.
 * - 모르는 칸은 "" (빈 따옴표)로 두면 화면에 "미정"으로 보입니다.
 * - 치수 단위는 mm, 가로(w) × 높이(h) × 깊이(d) 입니다.
 *   마감재(상판·타일 등)는 원장(슬랩) 규격으로 가로(w) × 세로(h) × 두께(d)를 적어요. 실제 시공 크기가 아니에요.
 * - status 값: "확정" / "검토 중" / "미정" 중 하나
 * - type 값: "가전" / "마감재" / "수전·도기" / "욕실 액세서리" (화면의 종류 필터에 쓰여요)
 * - choice: 여러 후보 중 하나만 쓸 때 같은 이름을 넣으면 "택1" 표시가 붙어요 (예: "로봇청소기")
 * - image: 대표 사진 주소(https://...) 또는 같이 올린 사진 파일 경로(예: "images/oven.jpg")
 * - finish(색상·마감), position(설치 위치·높이)은 수전·휴지걸이처럼 필요한 항목에만 채우면 돼요.
 *   비워 두면 그 줄은 화면에 나오지 않아요.
 * - 항목을 추가할 때는 { ... } 덩어리를 복사해서 붙이고, 덩어리 사이에 쉼표(,)를 꼭 넣으세요.
 */

window.SITE = {
  title: "우리집 가전·마감재·욕실 사양표",
  subtitle: "인테리어 시공 참고용 가전·주방 상판·수전·욕실 액세서리 목록",
  updated: "2026-12-28",           // 마지막으로 고친 날짜
  contact: "",                     // 예: "문의는 카카오톡으로 주세요" (전화번호·주소는 넣지 마세요)
  notice: "치수는 제품 외형 기준(mm)입니다. 매립장 제작 시 제조사 설치 도면의 여유 치수를 확인해 주세요."
};

// 공간 표시 순서 (필터 버튼 순서)
window.SPACES = ["주방", "다용도실", "거실", "안방", "안방 욕실", "거실 욕실", "기타"];

// 종류 표시 순서
window.TYPES = ["가전", "마감재", "수전·도기", "욕실 액세서리"];

window.ITEMS = [
  {
    space: "주방",
    type: "마감재",
    category: "상판",
    name: "주방 상판 (포세린 세라믹 슬랩)",
    brand: "T&P 세라믹",
    model: "미네랄 헤이즈 (MINERAL HAZE)",
    image: "images/mineral-haze.jpg",
    size: { w: "1600", h: "3200", d: "12" },   // 원장 규격: 가로 × 세로 × 두께
    finish: "디지털 스트럭처드 (요철 있는 표면)",
    position: "",
    power: "",
    install: "주방 상판",
    water: "",
    status: "검토 중",
    link: "",
    note: "재질 포세린, 노멀 바디(무늬는 표면에만 있음), 원산지 중국. 전시장 표기 가격 75,000원/㎡, 1장(5.12㎡) 384,000원. 앞면 끝 마감 방법(마이터 등)은 시공 업체와 확인 필요."
  },
  {
    space: "주방",
    type: "가전",
    category: "냉장고",
    name: "냉장고 (비스포크 1도어 키친핏 409L, 냉장 전용, 좌열림)",
    brand: "삼성전자",
    model: "RR40C7905DEW",
    image: "images/fridge-rr40c7905.jpg",
    size: { w: "595", h: "1853", d: "688" },
    power: "",                     // 예: "220V 일반 콘센트"
    install: "빌트인 냉장고장 안 (키친핏: 싱크대 깊이 700mm 기준)",  // 설치 방식·위치
    water: "",                     // 급수·배수·배기 필요 여부
    status: "검토 중",
    link: "https://org-sec-b2c.samsung.com/sec/refrigerators/one-door-rr40c7805ap-d2c/RR40C7905AP/",
    note: "조리대 쪽 첫 번째 칸"
  },
  {
    space: "주방",
    type: "가전",
    category: "냉장고",
    name: "냉동고 (1도어) - 예시",
    brand: "",
    model: "",
    size: { w: "", h: "", d: "" },
    power: "",
    install: "빌트인 냉장고장 안",
    water: "",
    status: "미정",
    link: "",
    note: "가운데 칸"
  },
  {
    space: "주방",
    type: "가전",
    category: "냉장고",
    name: "김치냉장고 (1도어) - 예시",
    brand: "",
    model: "",
    size: { w: "", h: "", d: "" },
    power: "",
    install: "빌트인 냉장고장 안",
    water: "",
    status: "미정",
    link: "",
    note: "거실 쪽 끝 칸"
  },
  {
    space: "주방",
    type: "가전",
    category: "오븐",
    name: "광파오븐 (BESPOKE 오븐 35L, 단종 모델)",
    brand: "삼성전자",
    model: "MC35R8088",
    image: "images/oven-mc35r8088.jpg",
    size: { w: "528", h: "404", d: "481" },
    power: "220V / 60Hz, 최대 2,850W (콤비 모드)",
    install: "아일랜드 수납 칸",
    water: "열·수증기 빠질 공간 필요",
    status: "검토 중",
    link: "https://www.samsung.com/sec/support/model/MC35R8088LC/",
    note: ""
  },
  {
    space: "주방",
    type: "가전",
    category: "쿡탑",
    name: "인덕션 (Infinite AI 플렉스존 + 쿡센서)",
    brand: "삼성전자",
    model: "CC99F63G1DSEK",
    image: "images/induction-cc99f63.jpg",
    size: { w: "", h: "", d: "" },
    power: "",
    install: "상판 타공",
    water: "",
    status: "검토 중",
    link: "https://www.samsung.com/sec/support/model/CC99F63G1DSEK/",
    note: "크기·타공 치수 확인 필요 (제조사 페이지에 없음)"
  },
  {
    space: "주방",
    type: "가전",
    category: "후드",
    name: "후드 (Bespoke 후드 Air, 침니형 90cm)",
    brand: "삼성전자",
    model: "NK90B8770AG",
    image: "images/hood-nk90b8770.jpg",
    size: { w: "898", h: "405~755", d: "500" },
    power: "210W",
    install: "벽 부착 (설치 높이: 전기 쿡탑 기준 575~750mm)",
    water: "배기 덕트 연결",
    status: "검토 중",
    link: "https://www.samsung.com/sec/hood/hood-nk90B8770ap-d2c/NK90B8770AG/",
    note: "높이는 연통 길이에 따라 405~755mm. 기존 90cm 후드 자리에 교체 가능, 60cm 자리는 사전 리폼 필요(제조사 안내)"
  },
  {
    space: "주방",
    type: "가전",
    category: "정수기",
    name: "정수기 (Bespoke 냉·온·정수)",
    brand: "삼성전자",
    model: "RWP54521HF3MF",
    image: "images/purifier-rwp54521.jpg",
    size: { w: "", h: "", d: "" },
    power: "",
    install: "",
    water: "급수 연결 필요",
    status: "검토 중",
    link: "https://www.samsung.com/sec/support/model/RWP54521HF3MF/",
    note: "크기·설치 방식 확인 필요 (제조사 페이지에 없음)"
  },
  {
    space: "주방",
    type: "가전",
    category: "로봇청소기",
    choice: "로봇청소기",
    name: "로봇청소기 (직배수 스테이션)",
    brand: "드리미",
    model: "X60 Master 직배수",
    image: "",
    size: { w: "416", h: "", d: "" },
    power: "",
    install: "스테이션 자리",
    water: "급수·배수 연결 (직배수)",
    status: "검토 중",
    link: "https://plan.danawa.com/info/?nPlanSeq=12745",
    note: "스테이션 크기 다나와 표기 416 × 249 × 442mm (가로×세로×깊이). 높이·깊이 순서는 확인 필요. 본체 350 × 350mm"
  },
  {
    space: "주방",
    type: "가전",
    category: "로봇청소기",
    choice: "로봇청소기",
    name: "로봇청소기 (직배수 버전)",
    brand: "DJI",
    model: "ROMO P2 직배수",
    image: "images/dji-romo-p2.jpg",
    size: { w: "", h: "", d: "" },
    power: "",
    install: "스테이션 자리",
    water: "급수·배수 연결 (직배수)",
    status: "검토 중",
    link: "https://store.dji.com/kr/product/dji-romo-p-2-auto-water-refill-drainage-version",
    note: "스테이션 크기 확인 필요 (DJI 스토어에 없음). 사진은 물탱크 버전"
  },
  {
    space: "다용도실",
    type: "가전",
    category: "세탁기",
    name: "세탁건조기 (비스포크 AI 원바디 25/22kg)",
    brand: "삼성전자",
    model: "WH90F2522AAHS",
    image: "images/washer-wh90f2522.jpg",
    size: { w: "686", h: "1890", d: "875" },
    power: "220V / 60Hz (세탁 가열 2,100W, 건조 2,300W)",
    install: "",
    water: "급수·배수 필요",
    status: "검토 중",
    link: "https://www.samsung.com/sec/support/model/WH90F2522AAHS/",
    note: ""
  },
  {
    space: "거실",
    type: "가전",
    category: "에어컨",
    name: "거실 에어컨 - 예시",
    brand: "",
    model: "",
    size: { w: "", h: "", d: "" },
    power: "",
    install: "",
    water: "배관·배수 위치 확인",
    status: "미정",
    link: "",
    note: ""
  },
  {
    space: "안방 욕실",
    type: "수전·도기",
    category: "양변기",
    name: "양변기 - 예시",
    brand: "",
    model: "",
    size: { w: "", h: "", d: "" },
    finish: "",
    position: "",
    power: "",
    install: "",
    water: "",
    status: "미정",
    link: "",
    note: ""
  },
  {
    space: "안방 욕실",
    type: "수전·도기",
    category: "샤워 수전",
    name: "샤워부스용 벽매립 해바라기 수전",
    brand: "필로토",
    model: "뚜뚜 벽매립해바라기 1702 브라운",
    image: "images/piloto-1702.jpg",
    size: { w: "", h: "", d: "" },
    finish: "브라운 (파우더코팅)",
    position: "",                  // 예: "바닥에서 1,000mm"
    power: "",
    install: "벽 매립",
    water: "냉온수 배관",
    status: "확정",
    link: "https://piloto.co.kr/shop/product/product_view?product_cd=100200",
    note: "제조사 표기 크기 68 × 68 × 337mm (가로·세로·깊이 순서 표기 없음). 1개. 공식몰 625,000원 (VAT 별도). 써모스탯 여부와 매립 본체(바디) 포함 여부는 제조사 페이지에 없어 확인 필요. 본체는 타일 전에 먼저 설치돼요."
  },
  {
    space: "안방 욕실",
    type: "수전·도기",
    category: "세면대 수전",
    name: "벽매립 세면대 수전",
    brand: "필로토",
    model: "뚜뚜 벽매립 5506 브라운",
    image: "images/piloto-5506.jpg",
    size: { w: "", h: "", d: "" },
    finish: "브라운 (파우더코팅)",
    position: "",
    power: "",
    install: "벽 매립",
    water: "냉온수 배관",
    status: "확정",
    link: "https://piloto.co.kr/shop/product/product_view?product_cd=100198",
    note: "제조사 표기 크기 68 × 260 × 118mm (순서 표기 없음). 같은 제품을 거실 욕실에도 1개 더, 총 2개. 공식몰 개당 224,000원 (VAT 별도). 매립 본체 포함 여부 확인 필요."
  },
  {
    space: "안방 욕실",
    type: "욕실 액세서리",
    category: "휴지걸이",
    name: "매립 휴지걸이 (선반형) - 예시",
    brand: "",
    model: "",
    size: { w: "", h: "", d: "" },
    finish: "",
    position: "",                  // 예: "변기 옆 벽, 바닥에서 700mm"
    power: "",
    install: "벽 매립",
    water: "",
    status: "검토 중",
    link: "",
    note: "타일 붙이기 전에 위치를 정해야 해요."
  },
  {
    space: "거실 욕실",
    type: "수전·도기",
    category: "욕조 수전",
    name: "욕조용 벽매립 수전",
    brand: "필로토",
    model: "뚜뚜 벽매립욕조 1701 브라운",
    image: "images/piloto-1701.jpg",
    size: { w: "", h: "", d: "" },
    finish: "브라운 (파우더코팅)",
    position: "",
    power: "",
    install: "벽 매립",
    water: "냉온수 배관",
    status: "확정",
    link: "https://piloto.co.kr/shop/product/product_view?product_cd=100199",
    note: "제조사 표기 크기 68 × 264 × 252mm (순서 표기 없음). 1개. 공식몰 536,000원 (VAT 별도). 써모스탯 여부와 매립 본체 포함 여부는 확인 필요."
  },
  {
    space: "거실 욕실",
    type: "수전·도기",
    category: "세면대 수전",
    name: "벽매립 세면대 수전",
    brand: "필로토",
    model: "뚜뚜 벽매립 5506 브라운",
    image: "images/piloto-5506.jpg",
    size: { w: "", h: "", d: "" },
    finish: "브라운 (파우더코팅)",
    position: "",
    power: "",
    install: "벽 매립",
    water: "냉온수 배관",
    status: "확정",
    link: "https://piloto.co.kr/shop/product/product_view?product_cd=100198",
    note: "안방 욕실과 같은 제품 (총 2개). 제조사 표기 크기 68 × 260 × 118mm (순서 표기 없음)."
  },
  {
    space: "거실 욕실",
    type: "욕실 액세서리",
    category: "휴지걸이",
    name: "휴지걸이 - 예시",
    brand: "",
    model: "",
    size: { w: "", h: "", d: "" },
    finish: "",
    position: "",
    power: "",
    install: "",
    water: "",
    status: "미정",
    link: "",
    note: ""
  },
  {
    space: "안방 욕실",
    type: "수전·도기",
    category: "세면대",
    name: "벽걸이 세면대 400 사이즈 (수전 구멍 없음)",
    brand: "필로토",
    model: "르메이 벽걸이 173A 홀없음 라이트베이지",
    image: "images/lemei-173a.jpg",
    size: { w: "430", h: "135", d: "390" },
    finish: "라이트베이지 무광 도기",
    position: "",
    power: "",
    install: "벽걸이",
    water: "배수",
    status: "확정",
    link: "https://piloto.co.kr/shop/product/product_view?product_cd=101155",
    note: "제조사 표기 430 × 390 × 135mm를 가로 × 깊이 × 높이로 읽었어요. 공식몰 246,000원 (VAT 별도)."
  },
  {
    space: "거실 욕실",
    type: "수전·도기",
    category: "세면대",
    name: "벽걸이 세면대 600 사이즈 (수전 구멍 없음)",
    brand: "필로토",
    model: "르메이 벽걸이 173B 홀없음 라이트베이지",
    image: "images/lemei-173b.jpg",
    size: { w: "600", h: "135", d: "470" },
    finish: "라이트베이지 무광 도기",
    position: "",
    power: "",
    install: "벽걸이",
    water: "배수",
    status: "확정",
    link: "https://piloto.co.kr/shop/product/product_view?product_cd=101157",
    note: "제조사 표기 600 × 470 × 135mm를 가로 × 깊이 × 높이로 읽었어요. 수건걸이는 별도 판매. 공식몰 334,000원 (VAT 별도)."
  }
];
