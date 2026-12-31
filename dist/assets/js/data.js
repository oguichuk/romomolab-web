/* ==========================================================================
   ROMOMO Lab — Centralized Structured Data & Bilingual (KOR / ENG) Content
   Grounded in 2026_RMM Introduction_v3.pdf, DBpia/KCI/MDPI, and @romomo.lab
   ========================================================================== */

window.ROMOMO_DATA = {
  lab: {
    email: "hcmoon@hongik.ac.kr",
    phone: "+82-2-320-1650",
    dbpiaAuthorUrl: "https://www.dbpia.co.kr/author/authorDetail?ancId=5456060",
    youtubeSearchUrl: "https://www.youtube.com/channel/UCPRUgvnKxGhSW3E5QBlI3Iw",
    instagramUrl: "https://www.instagram.com/romomo.lab/",
    instagramHandle: "@romomo.lab",
    hongikUrl: "https://www.hongik.ac.kr/",
    icrosUrl: "https://icros.org/main/",
    mrsUrl: "https://mrs.or.kr/",
    address: {
      ko: "서울특별시 마포구 와우산로 94 / 화성시 효행구 효행로 399",
      en: "94 Wausan-ro, Mapo-gu, Seoul / 399 Hyohaeng-ro, Hyohaeng-gu, Hwaseong-si, Republic of Korea"
    },
    hwaseongAddress: {
      ko: "화성시 효행구 효행로 399 홍익대학교 4차산업혁명캠퍼스(SMRC, 10,000 m² 실외 테스트 필드)",
      en: "399 Hyohaeng-ro, Hyohaeng-gu, Hwaseong-si, Hongik Univ. SMRC (10,000+ m² Outdoor Test Field)"
    },
    affiliation: {
      ko: "홍익대학교 기계시스템디자인공학과 · 자율주행 지능로봇 전공 · 국제디자인전문대학원(IDAS)",
      en: "Dept. of Mechanical and System Design Engineering · Autonomous Vehicle and Intelligent Robotics · IDAS, Hongik University"
    }
  },

  /* 7 Clean Top-Level Pages (Research & Projects Unified) */
  nav: [
    { id: "home", href: "index.html", label: { ko: "Home", en: "Home" } },
    { id: "about", href: "about.html", label: { ko: "About", en: "About" } },
    { id: "research", href: "research.html", label: { ko: "Research", en: "Research" } },
    { id: "people", href: "people.html", label: { ko: "People", en: "People" } },
    { id: "publications", href: "publications.html", label: { ko: "Publications", en: "Publications" } },
    { id: "news", href: "news.html", label: { ko: "News", en: "News" } },
    { id: "contact", href: "contact.html", label: { ko: "Contact", en: "Contact" } }
  ],

  /* 6-Domain Research Roadmap (from 2026_RMM Introduction_v3.pdf p.6) */
  roadmap: [
    { domain: "Platform / Hardware", items: ["Mobile Robot", "Quadruped Robot", "Autonomous Drone", "Mobile Manipulator"] },
    { domain: "Autonomous Driving", items: ["Autonomous Driving", "GPS Navigation", "Path Planning", "Off-Road Driving"] },
    { domain: "Localization / Mapping", items: ["LiDAR SLAM", "Multi-GNSS Localization", "Indoor Positioning", "UWB"] },
    { domain: "Sensor / Perception", items: ["Sensor Fusion", "LiDAR Processing", "Computer Vision", "Obstacle & Depth Sensing"] },
    { domain: "System / Control", items: ["Real-Time Control", "Multi-Robot OS", "Robot Communication", "Embedded Systems"] },
    { domain: "Design / HRI", items: ["Robot & PBV Design", "HRI", "Robot UI / UX", "Signage & Service Mobility"] }
  ],

  /* Unified Research Areas & Major Platforms (10 Dedicated Programs) */
  research: [
    {
      id: "sonata-lv3",
      num: "01",
      category: "vehicle",
      catLabel: { ko: "실차 자율주행 (LV3)", en: "Full-Size AV (LV3)" },
      period: "ONGOING",
      image: "assets/images/sonata-lv3.jpg",
      photos: [
        { src: "assets/images/sonata-lv3.jpg", caption: { ko: "현대 쏘나타 기반 LV3 실차 자율주행 차량 (홍익대학교)", en: "Hyundai Sonata LV3 Full-Size Autonomous Vehicle" } }
      ],
      title: { ko: "현대 쏘나타 LV3 실차 자율주행 차량 (Sonata Autonomous Vehicle)", en: "Hyundai Sonata LV3 Full-Size Autonomous Vehicle" },
      short: {
        ko: "양산 승용차(현대 쏘나타)를 기반으로 LiDAR·Dual Camera·RTK-GNSS/INS·WAVE V2X 센서와 자체 UMS 제어 보드를 통합하여 도심·실도로 LV3 자율주행 알고리즘을 연구합니다.",
        en: "Level 3 autonomous driving research on a production Hyundai Sonata integrating LiDAR, dual cameras, RTK-GNSS/INS, WAVE V2X, and custom UMS control boards."
      },
      goals: {
        ko: [
          "양산 승용차의 Classic CAN·조향(MDPS)·가감속(APS/BPS) 계통과 상위 자율주행 인지·판단 컴퓨터 간 신뢰성 있는 제어 인터페이스 구축",
          "도심지 교차로·딜레마 존·동적 장애물 환경에서의 정밀 측위, 교통 신호 인지 및 안전 속도 제어 검증"
        ],
        en: [
          "Build a reliable high-level/low-level control interface across Classic CAN, steering, and throttle/brake actuators.",
          "Validate urban localization, traffic-signal perception, and dilemma-zone speed control on real roads."
        ]
      },
      tech: {
        ko: [
          "상위 계층(High Level): VLP-16/32 LiDAR, Dual Camera, PwrPak7D-E2 GNSS/INS, WAVE V2X, 다중 산업용 PC(Ethernet 연동)",
          "하위 계층(Low Level): 자체 UMS Board 1(ASM/APM)·Board 2(BCM), VCU 및 Classic CAN·Control CAN 이중화 제어",
          "LiDAR-정밀도로지도(HD Map) 병합, GNSS 헤딩 캘리브레이션, 딥러닝 기반 교통 신호 인지 및 딜레마 존 속도 제어"
        ],
        en: [
          "High Level: VLP-16/32 LiDAR, dual cameras, PwrPak7D-E2 GNSS/INS, WAVE V2X, and dual industrial PCs over Ethernet",
          "Low Level: Custom UMS Board 1 (ASM/APM) and Board 2 (BCM), VCU, and Classic/Control CAN integration",
          "LiDAR-HD map alignment, GNSS heading calibration, real-time traffic signal detection, and dilemma-zone control"
        ]
      },
      outcomes: {
        ko: [
          "실차 쏘나타 LV3 자율주행 테스트베드 상시 운용 및 홍익 SMRC·도심 시험 구간 실도로 주행 검증",
          "제어로봇시스템학회 논문지 (SCOPUS) 정밀도로지도 병합·신호인지·딜레마 존 속도 제어 다수 게재"
        ],
        en: [
          "Active full-size Sonata LV3 testbed validated on proving-ground and urban road courses",
          "Multiple Journal of ICROS (SCOPUS) articles on HD-map fusion, signal recognition, and dilemma-zone control"
        ]
      },
      tags: ["Sonata LV3", "VLP-32 LiDAR", "WAVE V2X", "HD Map"],
      externalLink: { label: { ko: "홍익 SMRC 실외 테스트 필드", en: "Hongik SMRC Proving Ground" }, href: "about.html#facilities" },
      paperUrl: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11266665"
    },
    {
      id: "withus-lv5",
      num: "02",
      category: "vehicle",
      catLabel: { ko: "완전자율주행 셔틀 (LV5)", en: "LV5 Autonomous Shuttle" },
      period: "ONGOING",
      image: "assets/images/shuttle-lv5.jpg",
      photos: [
        { src: "assets/images/shuttle-lv5.jpg", caption: { ko: "라스트마일 LV5 완전자율주행 셔틀 (WITH:US)", en: "Last-Mile Level 5 Full Autonomous Shuttle (WITH:US)" } },
        { src: "assets/images/shuttle-lv5-field.jpg", caption: { ko: "WITH:US LV5 자율주행 셔틀 야외 실증 현장", en: "Outdoor Field Deployment of WITH:US Level 5 Shuttle" } },
        { src: "assets/images/smrc-lab.jpg", caption: { ko: "홍익 SMRC 실내 격납고 내 LV5 자율주행 셔틀(국산·미국 플랫폼)", en: "Domestic and US Level 5 Autonomous Shuttles at Hongik SMRC" } }
      ],
      title: { ko: "위더스(WITH:US) LV5 완전자율주행 셔틀 (Full Autonomous Shuttle)", en: "WITH:US Level 5 Full Autonomous Shuttle (Last-Mile Mobility)" },
      short: {
        ko: "운전석·스티어링 휠이 없는 라스트마일 LV5 완전자율주행 셔틀(WITH:US, 국산·미국 플랫폼 보유)을 기반으로 도심·비포장·캠퍼스 환경의 무인 셔틀 자율주행과 승객 서비스를 연구합니다.",
        en: "Driverless Level 5 last-mile shuttle research on WITH:US (domestic and US shuttle platforms), covering perception, localization, path planning, and passenger-service operations."
      },
      goals: {
        ko: [
          "운전자 개입이 없는 LV5 완전자율주행 셔틀의 다중 센서 측위, 동적 보행자·차량 회피 및 정밀 정차 제어 확립",
          "도심 라스트마일, 캠퍼스 및 비포장 구간을 아우르는 무인 셔틀 실증과 원격 관제 연계 연구"
        ],
        en: [
          "Establish multi-sensor localization, pedestrian/vehicle avoidance, and precision docking for driverless LV5 shuttles.",
          "Validate autonomous shuttle operations and remote supervision across urban, campus, and unpaved routes."
        ]
      },
      tech: {
        ko: [
          "국내 최초 상용화형 LV5 완전자율주행 셔틀 WITH:US 및 미국형 LV5 자율주행 셔틀 플랫폼 보유·운용",
          "루프 통합형 3D LiDAR·GNSS·비전 센서 퓨전 기반 실시간 객체 좌표 생성 및 전역 경로 회귀 알고리즘",
          "승객 탑승 환경에서의 저충격 가감속 프로파일, 디지털 트윈 연동 및 비상 안전 정지(Fail-Safe) 제어"
        ],
        en: [
          "In-house operation of domestic WITH:US LV5 autonomous shuttle and US-spec LV5 shuttle platforms",
          "Roof-integrated 3D LiDAR, GNSS, and vision fusion with dynamic obstacle avoidance and global path recovery",
          "Smooth passenger acceleration profiles, digital-twin integration, and fail-safe emergency stop control"
        ]
      },
      outcomes: {
        ko: [
          "홍익 SMRC 및 실외 시험 구간에서 WITH:US LV5 셔틀 포장·비포장 자율주행 실증 수행",
          "제어로봇시스템학회 논문지 (SCOPUS) 실시간 객체 회피·전역 경로 회귀 및 디지털 트윈 연동 논문 발표"
        ],
        en: [
          "Validated WITH:US LV5 autonomous shuttle across paved and unpaved proving-ground routes",
          "Published papers in Journal of ICROS (SCOPUS) and KSAE on obstacle avoidance and digital-twin integration"
        ]
      },
      tags: ["WITH:US", "Level 5 Shuttle", "Last-Mile", "Digital Twin"],
      externalLink: { label: { ko: "보유 플랫폼 인프라 보기", en: "View Lab Facilities" }, href: "about.html#facilities" },
      paperUrl: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11621144"
    },
    {
      id: "park-shuttle",
      num: "03",
      category: "vehicle",
      catLabel: { ko: "공원·지정구역 셔틀", en: "Park Autonomous Shuttle" },
      period: "2023–2026",
      image: "assets/images/park-shuttle.jpg",
      photos: [
        { src: "assets/images/park-shuttle.jpg", caption: { ko: "공원·지정구역 8인승 자율주행 셔틀 (BELLE FORET · OEM 공동개발)", en: "8-Passenger Autonomous Shuttle for Park & Designated Areas" } },
        { src: "assets/images/park-shuttle-drive.jpg", caption: { ko: "자체 제작 8인승 셔틀 전동 조향·구동부 메커니즘 실물 조립", en: "In-House Electric Steering and Drive Assembly for 8-Passenger Shuttle" } },
        { src: "assets/images/smrc-field.jpg", caption: { ko: "화성 SMRC 10,000 m² 실외 테스트 필드 주행 검증 환경", en: "10,000+ m² Outdoor Proving Ground at Hongik SMRC" } }
      ],
      title: { ko: "공원·지정구역 8인승 자율주행 셔틀 (OEM 공동개발)", en: "8-Passenger Autonomous Shuttle for Park and Designated Areas" },
      short: {
        ko: "리조트·공원·지정구역 운행을 목표로 OEM과 공동 개발한 8인승 대형 전동 자율주행 셔틀(5,000×2,300×2,500 mm, 2,000 kg)의 차대·구동부 설계 제작부터 실외 자율주행까지 수행했습니다.",
        en: "OEM-co-developed 8-passenger electric autonomous shuttle (5,000×2,300×2,500 mm, 2,000 kg) engineered from chassis and drive fabrication to outdoor autonomous driving in parks and resorts."
      },
      goals: {
        ko: [
          "공원·리조트·관광지 등 지정구역 전용 8인승 대형 전동 셔틀의 고하중 차대, 조향 기구 및 30 kWh 전장 시스템 직접 개발",
          "경사로·굴곡 도로·보행자 혼재 구간에서의 안정적인 저속 정밀 경로 추종 및 승하차 구간 자율 운행 구현"
        ],
        en: [
          "Engineer heavy-duty chassis, steering actuation, and 30 kWh electric powertrain for an 8-passenger designated-area shuttle.",
          "Deliver smooth low-speed path tracking and autonomous operation across slopes, curves, and pedestrian zones."
        ]
      },
      tech: {
        ko: [
          "차량 제원: 5,000×2,300×2,500 mm, 중량 2,000 kg, 탑승 정원 8명(승객 8인승 캐빈 설계)",
          "전동 파워트레인: 9.5 kW AC 유도모터 구동, 30 kWh 대용량 리튬 배터리 팩 및 자체 전동 조향 액추에이터 제작",
          "지정구역 특화 다중 GNSS·LiDAR 측위, 보행자 안전 감속·정지 및 저속 고정밀 경로 추종 제어"
        ],
        en: [
          "Dimensions & Capacity: 5,000×2,300×2,500 mm, 2,000 kg curb weight, 8-passenger enclosed cabin",
          "Powertrain: 9.5 kW AC electric drive, 30 kWh lithium battery pack, and custom electric steering actuator",
          "Multi-GNSS/LiDAR localization, pedestrian-safe deceleration, and precision path tracking for designated zones"
        ]
      },
      outcomes: {
        ko: [
          "OEM 공동개발 8인승 공원용 자율주행 셔틀 실차 제작 및 실외 주행 시험 완료 (BELLE FORET 프로젝트)",
          "대형 전동 셔틀 차대·조향·자율주행 통합 설계 노하우 확보 및 후속 목적기반모빌리티(PBV) 연구 연계"
        ],
        en: [
          "Completed full-scale 8-passenger autonomous shuttle fabrication and outdoor field trials (BELLE FORET)",
          "Established full-vehicle chassis, steering, and autonomy engineering foundations for follow-on PBV programs"
        ]
      },
      tags: ["8-Passenger Shuttle", "30 kWh EV", "OEM Co-Dev", "BELLE FORET"],
      externalLink: { label: { ko: "홍익 SMRC 실외 테스트 필드", en: "Hongik SMRC Proving Ground" }, href: "about.html#facilities" },
      paperUrl: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12858881"
    },
    {
      id: "autonomous-racing",
      num: "04",
      category: "vehicle",
      catLabel: { ko: "자율주행 레이싱 플랫폼", en: "Autonomous Racing" },
      period: "ONGOING",
      image: "assets/images/ev-hirace-team.jpg",
      photos: [
        { src: "assets/images/ev-hirace-team.jpg", caption: { ko: "제5회 국제 대학생 EV 자율주행 경진대회 홍익대 Hi-Race (1/2 스케일)", en: "Hongik Hi-Race 1/2-Scale Team at 5th Autonomous EV Competition" } },
        { src: "assets/images/kros-racer.jpg", caption: { ko: "자체 제작 KROS 자율주행 로봇 레이싱 플랫폼", en: "In-House KROS Autonomous Robot Racing Platform" } },
        { src: "assets/images/roborace-car-drive.jpg", caption: { ko: "2026 자율주행 로봇레이스 ROMOMO #82 야외 주행", en: "ROMOMO #82 Autonomous Racing Vehicle on Track" } },
        { src: "assets/images/roborace-two-cars.jpg", caption: { ko: "자체 제작 1/2 스케일 자율주행 차량 #82 · #11", en: "In-House 1/2-Scale Autonomous Vehicles #82 and #11" } },
        { src: "assets/images/ev-10th-track.jpg", caption: { ko: "1/10 스케일 실내 자율주행 경진대회 트랙", en: "1/10-Scale Indoor Autonomous Racing Track" } }
      ],
      title: { ko: "자율주행 스케일 레이싱 플랫폼 (ROMO RACING · 1/2 · 1/5 · 1/10)", en: "Autonomous Scale Racing Platforms (ROMO RACING · 1/2, 1/5 & 1/10)" },
      short: {
        ko: "자체 3D CAD 기반 1/2·1/5·1/10 스케일 전기 자율주행 차량의 차대·조향 기구 제작부터 다중 GNSS·LiDAR 측위, 고속 경로 추종 및 장애물 회피 제어를 연구합니다.",
        en: "In-house 3D CAD design, fabrication, multi-GNSS/LiDAR localization, path tracking, and obstacle avoidance across 1/2, 1/5, and 1/10 scale electric autonomous vehicles."
      },
      goals: {
        ko: [
          "차대 프레임, 현가·조향 기구 및 센서 마운트 설계부터 자율주행 소프트웨어까지 전 과정 내재화",
          "고속·동적 주행 조건에서의 다중 GNSS 오류 검출, LiDAR-정밀도로지도 정합 및 차량 동역학 제어 검증"
        ],
        en: [
          "Develop integrated mechanical hardware, electronics, and autonomy software across multiple vehicle scales.",
          "Validate multi-GNSS fault detection, LiDAR-HD map alignment, and vehicle dynamics control at high speed."
        ]
      },
      tech: {
        ko: [
          "자체 3D CAD(ROMOMO_Racing_Platform) 및 ERP-42 기반 자율주행 테스트베드 운용",
          "칼만필터 기반 다중 GNSS 결합·위치 보정 및 실시간 객체 좌표 생성·회피 알고리즘",
          "후륜 인휠(In-Wheel) 독립구동 능동 조향 및 가변 전방주시거리 Pure Pursuit 제어"
        ],
        en: [
          "Custom 3D CAD racing chassis (ROMOMO_Racing_Platform) and ERP-42 autonomous testbeds",
          "Kalman-filter multi-GNSS fusion, position correction, and dynamic object avoidance",
          "Active rear in-wheel steering and adaptive look-ahead Pure Pursuit tracking"
        ]
      },
      outcomes: {
        ko: [
          "2026 제5회 국제 대학생 EV 자율주행 경진대회 최우수상 및 1/10 부문 장려상 2팀 수상",
          "MDPI Sensors·Actuators (2026, SCIE) 및 제어로봇시스템학회 논문지 (SCOPUS) 다수 게재"
        ],
        en: [
          "Top Excellence and two Encouragement awards at 5th International Student Autonomous EV Competition (2026)",
          "Published in MDPI Sensors, Actuators (2026, SCIE), and Journal of ICROS (SCOPUS)"
        ]
      },
      tags: ["Vehicle CAD", "Multi-GNSS", "LiDAR", "In-Wheel Steering"],
      videoId: "cahQcXVDCqw",
      videoLabel: { ko: "대회 주행 영상 ▶", en: "Watch Race Video ▶" },
      externalLink: { label: { ko: "관련 기사 보기", en: "Read Article" }, href: "https://www.hellot.net/news/article.html?no=110010" },
      paperUrl: "https://doi.org/10.3390/s26185983"
    },
    {
      id: "legged-autonomy",
      num: "05",
      category: "legged",
      catLabel: { ko: "4족보행 · 휴머노이드", en: "Legged & Humanoid" },
      period: "2026–2027",
      image: "assets/images/romodog-snow.jpg",
      photos: [
        { src: "assets/images/romodog-snow.jpg", caption: { ko: "ROMODOG 비정형 적설 환경 자율주행 (KRoC 2026)", en: "ROMODOG Navigating Unstructured Snow Course (KRoC 2026)" } },
        { src: "assets/images/romodog-snow-2.jpg", caption: { ko: "적설·빙판 험지 극복 주행 실험", en: "Off-Road Snow and Ice Traversal Test" } },
        { src: "assets/images/kroc-award.jpg", caption: { ko: "제21회 KRoC 2026 사족보행 자율주행 부문 대상 시상", en: "KRoC 2026 Quadruped Autonomous Division Grand Prize" } },
        { src: "assets/images/kroc-team.jpg", caption: { ko: "KRoC 2026 ROMODOG 출전 팀 단체 기념사진", en: "Team ROMODOG at KRoC 2026" } }
      ],
      title: { ko: "4족보행 및 휴머노이드 자율주행 (ROMODOG · KRoC 2027)", en: "Quadruped and Humanoid Autonomous Navigation (ROMODOG & KRoC 2027)" },
      short: {
        ko: "비정형 적설·험지 환경의 4족보행 자율주행(ROMODOG, 2026 KRoC 대상)을 기반으로, 2027년 2월 KRoC에서는 4족보행 로봇 2대 운용 및 휴머노이드 자율주행 부문에 출전합니다.",
        en: "Autonomous navigation for quadruped robots on snow-covered off-road terrain (ROMODOG, KRoC 2026 Grand Prize), expanding to dual-quadruped and humanoid entries at KRoC 2027."
      },
      goals: {
        ko: [
          "적설·단차·경사로가 혼재된 비정형 야외 환경에서 외부 원격 조작 없는 독립형 자율주행 구현",
          "2027년 2월 한국로봇종합학술대회(KRoC) 4족보행 로봇 2대 운용 및 휴머노이드 자율주행 출전 검증"
        ],
        en: [
          "Achieve standalone autonomous navigation across snow, steps, and slopes without teleoperation.",
          "Deploy dual quadruped robots and an autonomous humanoid robot at KRoC in February 2027."
        ]
      },
      tech: {
        ko: [
          "RDDF 경유점에 목표 속도와 보행 모드 전환 정보를 포함한 경로 기반 운용 전략",
          "3D LiDAR·Depth Camera·RTK-GNSS 센서 융합 및 ROI 기반 실시간 장애물 회피",
          "전방 지형 거칠기 기반 능동 속도 제어 및 LiDAR-IMU 3D 매핑 궤적 왜곡 개선"
        ],
        en: [
          "RDDF waypoint scheduling encoding target speed and gait-mode transitions",
          "3D LiDAR, depth camera, and RTK-GNSS fusion with real-time ROI obstacle avoidance",
          "Terrain-roughness-based active speed control and LiDAR-IMU 3D mapping distortion reduction"
        ]
      },
      outcomes: {
        ko: [
          "2026 한국로봇종합학술대회(KRoC) 사족보행 로봇 자율주행 부문 대상 수상 (ROMODOG 팀)",
          "로봇학회 논문지 21(3) (2026.09) 게재 및 2026 제6회 국방로봇학회 구두발표"
        ],
        en: [
          "Grand Prize, Quadruped Autonomous Division, KRoC 2026 (Team ROMODOG)",
          "Published in Journal of Korea Robotics Society 21(3), Sep 2026"
        ]
      },
      tags: ["ROMODOG", "Humanoid", "KRoC 2027", "RDDF"],
      videoId: "8gM2MDpp5_k",
      videoLabel: { ko: "KRoC 주행 영상 ▶", en: "Watch KRoC Video ▶" },
      externalLink: { label: { ko: "야외 실험 릴스", en: "Field Trial Reel" }, href: "https://www.instagram.com/romomo.lab/reel/Dhkz4Jlyy7N/" },
      paperUrl: "https://doi.org/10.7746/jkros.2026.21.3.379"
    },
    {
      id: "delivery-escort",
      num: "06",
      category: "ugv",
      catLabel: { ko: "배달 · 안심귀가 로봇", en: "Delivery & Escort Robots" },
      period: "2022–2026",
      image: "assets/images/delivery-slam.jpg",
      photos: [
        { src: "assets/images/delivery-slam.jpg", caption: { ko: "홍익대 SLAM 기반 실외 완전자율주행 배달 로봇 (250 kg, 3 kW AC)", en: "SLAM-Based Full Autonomous Outdoor Delivery Robot (250 kg)" } },
        { src: "assets/images/escort-robot.jpg", caption: { ko: "자율주행 안심귀가·에스코트 로봇 실물 프로토타입 제작", en: "Autonomous Escort Robot Hardware Prototype" } },
        { src: "assets/images/escort-concept.jpg", caption: { ko: "사용자 음성·시각 인터랙션(HRI) 기반 안심귀가 로봇 디자인", en: "HRI and Audio Interaction Design for Escort Robot" } }
      ],
      title: { ko: "라스트마일 SLAM 자율주행 배달 및 안심귀가 로봇", en: "Last-Mile SLAM Delivery and Autonomous Escort Robots" },
      short: {
        ko: "보행자 도로·캠퍼스·단지 내 환경에서 LiDAR SLAM과 GNSS를 융합해 자율 주행하는 고하중 실외 배달 로봇(적재 200 kg)과 사용자 동행형 안심귀가 로봇을 개발합니다.",
        en: "Heavy-payload outdoor SLAM delivery robots (200 kg payload) and human-interactive autonomous escort robots operating across campus and pedestrian environments."
      },
      goals: {
        ko: [
          "도심 보행로·건물 진입로 등 GPS 음영 구간이 혼재된 실내·외 환경에서 안정적인 SLAM 자율주행 구현",
          "보행자 안전을 고려한 야간 조명·음성 안내·HRI 인터랙션 기반 안심귀가·생활 서비스 로봇 실증"
        ],
        en: [
          "Achieve seamless indoor-outdoor SLAM navigation across GPS-denied pedestrian corridors and campus walkways.",
          "Validate human-robot interaction, lighting, and audio guidance for night-time escort and service robots."
        ]
      },
      tech: {
        ko: [
          "실외 배달 로봇: 1,320×660×1,100 mm, 자중 250 kg(적재 200 kg), 3 kW AC 유도모터, 48V 150 Ah 배터리",
          "GPS-SLAM 비교·융합 측위 알고리즘 및 좁은 통로·보행자 회피 실시간 경로 추종 제어",
          "안심귀가·횡단 보조 로봇: 3D 프린팅 외장 프로토타이핑 및 오디오·시각 피드백 HRI 통합"
        ],
        en: [
          "Outdoor Delivery Robot: 1,320×660×1,100 mm, 250 kg weight (200 kg payload), 3 kW AC drive, 48V 150 Ah pack",
          "GPS-SLAM hybrid localization and narrow-corridor obstacle avoidance control",
          "Escort & crossing-assist robots with 3D-printed enclosures and audio-visual HRI modules"
        ]
      },
      outcomes: {
        ko: [
          "홍익대학교 캠퍼스 및 단지 내 실외 SLAM 배달 로봇 주행 실증 및 안심귀가 로봇 프로토타입 제작 완료",
          "전자공학회논문지 59(12) (2022.12, KCI) 및 한국자동차공학회·한국HCI학회 논문 다수 발표"
        ],
        en: [
          "Completed outdoor SLAM delivery robot trials on campus and built full-scale escort robot prototypes",
          "Published in IEIE Journal 59(12) (2022) and KSAE / HCI Korea conferences"
        ]
      },
      tags: ["SLAM Delivery", "200kg Payload", "Escort Robot", "Campus HRI"],
      externalLink: { label: { ko: "관련 논문 보기 (DBpia)", en: "View Paper (DBpia)" }, href: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11179178" },
      paperUrl: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11179178"
    },
    {
      id: "unstructured-amr",
      num: "07",
      category: "ugv",
      catLabel: { ko: "비정형 UGV · 다중 AMR", en: "UGV & Multi-AMR" },
      period: "ONGOING",
      image: "assets/images/amr-multi.jpg",
      photos: [
        { src: "assets/images/amr-multi.jpg", caption: { ko: "다중 AMR 중앙 관제용 이동 플랫폼 2대", en: "Dual AMR Platforms for Centralized RF Supervisory Control" } },
        { src: "assets/images/mrs-talk-lee.jpg", caption: { ko: "제6회 국방로봇학회 RF 다중 무인 플랫폼 관제 구두발표 (이상희)", en: "Oral Presentation on Multi-Platform RF Control (Sanghui Lee)" } },
        { src: "assets/images/ugv-chassis.jpg", caption: { ko: "비정형 환경 주행용 대형 전동 UGV 차대 시험", en: "Large Electric UGV Chassis Off-Road Test" } }
      ],
      title: { ko: "비정형 환경 UGV 및 다중 AMR 중앙 관제 시스템", en: "Unstructured-Environment UGV and Multi-AMR Supervisory Control" },
      short: {
        ko: "험지 주행용 무인지상차량(UGV)과 다수의 자율이동로봇(AMR)을 900 MHz RF 통신 환경에서 통합 관제하고, 슬립 검출·차동 잠금 및 군집 제어 기술을 연구합니다.",
        en: "Off-road unmanned ground vehicles (UGVs) and centralized supervisory control for multiple autonomous mobile robots (AMRs) over 900 MHz RF communication."
      },
      goals: {
        ko: [
          "비정형 야외 및 공장·물류 환경에서 다수의 무인 이동 플랫폼을 안정적으로 동시 관제하는 통신·제어 구조 확립",
          "4륜 구동 이동 로봇의 험지 휠 슬립 검출 및 차동 잠금장치 제어를 통한 주행 안정성 향상"
        ],
        en: [
          "Establish scalable centralized control and RF communication protocols for fleets of AMRs.",
          "Improve off-road mobility through wheel-slip detection and differential-lock control."
        ]
      },
      tech: {
        ko: [
          "플랫폼 ID 기반 일괄 전송(Batch Transmission), 폴링 피드백, 비상정지 및 페일세이프 RF 통신 아키텍처",
          "모바일 마스터 차량 외부 LiDAR 인지 기반 센서 경량화 슬레이브 차량 중앙 제어(VMALT)",
          "비정형 험지 주행용 UGV 차대 및 라스트마일 SLAM 자율주행 배달 로봇(250kg, 3kW AC 구동)"
        ],
        en: [
          "Batch command transmission, polling telemetry, E-stop, and timeout failsafe over 900 MHz RF",
          "Mobile-master-vehicle LiDAR perception and centralized control for sensor-light slave vehicles",
          "Off-road UGV testbeds and SLAM autonomous delivery platform (250 kg, 3 kW AC drive)"
        ]
      },
      outcomes: {
        ko: [
          "제어로봇시스템학회 논문지 32(11) (2026.11, SCOPUS) 다수 AMR RF 관제 논문 게재",
          "2026 제6회 국방로봇학회 우수포스터상 수상 (휠 슬립 검출 및 차동 잠금장치 제어)"
        ],
        en: [
          "Published in Journal of ICROS 32(11), Nov 2026 (SCOPUS)",
          "Best Poster Award at 6th Defense Robotics Conference (Dec 2026)"
        ]
      },
      tags: ["Multi-AMR", "RF Control", "Off-Road UGV", "Wheel-Slip Control"],
      externalLink: { label: { ko: "국방로봇학회 수상 기록", en: "MRS Award Post" }, href: "https://www.instagram.com/romomo.lab/p/DhHXazUkvmq/" },
      paperUrl: "https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003401874"
    },
    {
      id: "pbr-design",
      num: "08",
      category: "pbm",
      catLabel: { ko: "PBM · 농업 · 디자인", en: "PBM, Agri & Design" },
      period: "2024–2026",
      image: "assets/images/rofarm-booth.jpg",
      photos: [
        { src: "assets/images/rofarm-booth.jpg", caption: { ko: "서울디자인페스티벌 ROFARM 전시 부스 (홍익대 × 민트로봇)", en: "ROFARM Exhibition Booth at Seoul Design Festival" } },
        { src: "assets/images/agri-control.jpg", caption: { ko: "과수원·밭 농업용 자율주행 방제 로봇 실외 실증", en: "Autonomous Agricultural Spraying and Control Robot Field Test" } },
        { src: "assets/images/agri-greenhouse.jpg", caption: { ko: "스마트팜·시설원예 자율주행 농업 로봇 플랫폼", en: "Smart-Farm Autonomous Greenhouse Robot Platform" } },
        { src: "assets/images/romob-stage.jpg", caption: { ko: "투명 LED 사이니지 로봇 ROMOB 무대 시연", en: "ROMOB Transparent LED Signage Robot Showcase" } },
        { src: "assets/images/romo-b-cad.jpg", caption: { ko: "4륜 독립조향 공용 베이스 ROMO-B (756×596.6×342 mm)", en: "ROMO-B 4WS Modular Chassis Platform" } }
      ],
      title: { ko: "목적기반모빌리티(PBM) 및 인간 중심 디자인 (ROFARM · ROMOB)", en: "Purpose-Based Mobility and Human-Centered Design (ROFARM & ROMOB)" },
      short: {
        ko: "4륜 독립조향 공용 베이스(ROMO-B) 위에 농업 작업기(ROFARM), 투명 LED 사이니지 및 서빙 캐빈(ROMOB)을 결합하여 공학 설계와 산업 디자인을 통합 연구합니다.",
        en: "Combining a 4WS modular robot base (ROMO-B) with agricultural payloads (ROFARM), transparent LED signage, and service cabins (ROMOB) in collaboration with Hongik IDAS."
      },
      goals: {
        ko: [
          "4륜 독립구동·독립조향 공용 플랫폼(ROMO-B: 756×596.6×342 mm, 4WS) 기반 다목적 상부 모듈 확장",
          "농업·전시·안내 환경에서 사용자 상호작용(HRI)과 상용화 디자인 프로세스 정립"
        ],
        en: [
          "Standardize an independent 4WS/4WD modular chassis (ROMO-B: 756×596.6×342 mm) for swappable payloads.",
          "Establish commercialization-ready design and HRI processes for agricultural and service robots."
        ]
      },
      tech: {
        ko: [
          "ROMO-B: 4륜 인휠 BLDC 구동, 4륜 독립 조향 서보, 알루미늄 메인 프레임, CAN·RF 제어 구조",
          "ROFARM 및 밭 농업용 제초·방제 로봇: Solid-State LiDAR 두둑 감지 및 실시간 주행 경로 생성",
          "ROMOB: 투명 LED 사이니지·모바일 스테이지 및 홍익대 캠퍼스 실도로 LiDAR·GPS 자율주행"
        ],
        en: [
          "ROMO-B: 4x in-wheel BLDC drives, independent 4WS steering servos, aluminum frame, CAN/RF architecture",
          "ROFARM and agricultural weeding/spraying robots using solid-state LiDAR ridge detection",
          "ROMOB transparent LED signage and mobile stage tested outdoors with LiDAR and GPS"
        ]
      },
      outcomes: {
        ko: [
          "2025 서울디자인페스티벌 ROFARM 전시, 킨텍스 서울모빌리티쇼 ROMOB 전시, 홍익 패션위크 협업",
          "기초조형학연구 26(5) (2025.10) PBM 개발 및 디자인 프로세스 논문 게재"
        ],
        en: [
          "Exhibited ROFARM at Seoul Design Festival 2025 and ROMOB at Seoul Motor Show (KINTEX)",
          "Published PBM commercialization and design process paper (Oct 2025)"
        ]
      },
      tags: ["ROMO-B (4WS)", "ROFARM", "ROMOB PBV", "HRI Design"],
      externalLink: { label: { ko: "ROMOB 전시 영상", en: "ROMOB Showcase Reel" }, href: "https://www.instagram.com/romomo.lab/reel/DaDeQVxSU3U/" },
      paperUrl: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12456872"
    },
    {
      id: "defense-service",
      num: "09",
      category: "ugv",
      catLabel: { ko: "국방 · 특수 서비스 로봇", en: "Defense & Service" },
      period: "2022–2026",
      image: "assets/images/defense-ugv.jpg",
      photos: [
        { src: "assets/images/defense-ugv.jpg", caption: { ko: "고하중 국방 경계 로봇 야외 험지 주행 시험", en: "Heavy-Payload Border Guard UGV Field Trial" } },
        { src: "assets/images/snowbot.jpg", caption: { ko: "특수 서비스 자율주행 로봇 Snowbot 야간 실증", en: "Snowbot Autonomous Service Vehicle Night Test" } }
      ],
      title: { ko: "국방 경계·순찰 로봇 및 특수 서비스 이동체 (Border Guard · Snowbot)", en: "Defense Patrol UGVs and Special-Purpose Service Robots" },
      short: {
        ko: "포장·비포장 노면을 주행하는 고하중 국방 경계 로봇(자중 400 kg, 적재 500 kg)과 야간 자율 제설·특수 서비스 로봇(Snowbot)을 개발합니다.",
        en: "Heavy-payload autonomous border-guard UGV (400 kg weight, 500 kg payload) and autonomous night-operation Snowbot service vehicle."
      },
      goals: {
        ko: [
          "비포장·경사·악천후 등 가혹한 야외 운용 환경에 대응하는 고하중 전동 차대 및 자율주행 제어 구현",
          "국방 감시·순찰 및 제설·시설 관리 등 현장 특화형 무인 서비스 로봇 실증"
        ],
        en: [
          "Engineer heavy-duty electric chassis and autonomous control for unpaved and adverse outdoor conditions.",
          "Validate autonomous patrol, snow-clearing, and park shuttle platforms in real operational sites."
        ]
      },
      tech: {
        ko: [
          "국방 경계 로봇: 2300×1250×1000 mm, 9.5 kW AC 유도모터(50:1 감속), 48V 10 kWh 리튬이온 배터리",
          "자율주행 공원 셔틀(OEM 공동개발): 5000×2300×2500 mm, 8인승, 30 kWh 배터리, 9.5 kW 전동 구동",
          "자율주행 순찰 로봇 경로 추종·차선 인식 통합 제어 및 다중 센서 장애물 회피"
        ],
        en: [
          "Border Guard UGV: 2300×1250×1000 mm, 9.5 kW AC induction drive (50:1), 48V 10 kWh Li-ion pack",
          "Park Autonomous Shuttle (with OEM): 5000×2300×2500 mm, 8-passenger capacity, 30 kWh pack",
          "Integrated lane detection, path tracking, and multi-sensor obstacle avoidance"
        ]
      },
      outcomes: {
        ko: [
          "국방 경계 로봇 차대 제작·야외 험지 주행 시험(홍익 SMRC) 및 Snowbot 야간 실증 완료",
          "국방로봇학회 논문집 (2022, 2026) 게재 및 학술대회 발표"
        ],
        en: [
          "Completed Border Guard UGV unpaved field tests at SMRC and night-time Snowbot validation",
          "Published in Journal of Military Robotics Society (2022, 2026)"
        ]
      },
      tags: ["Defense UGV", "500kg Payload", "Snowbot", "Autonomous Shuttle"],
      externalLink: { label: { ko: "국방로봇학회 바로가기", en: "MRS Website" }, href: "https://mrs.or.kr/" },
      paperUrl: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11202247"
    },
    {
      id: "uav-mobility",
      num: "10",
      category: "uav",
      catLabel: { ko: "무인항공기(UAV) · 지능 인지", en: "UAV & Perception" },
      period: "ONGOING",
      image: "assets/images/ugv-chassis.jpg",
      photos: [
        { src: "assets/images/ugv-chassis.jpg", caption: { ko: "홍익 SMRC 실외 주행 테스트베드 실증", en: "Outdoor Proving Ground Testbed at Hongik SMRC" } },
        { src: "assets/images/smrc-field.jpg", caption: { ko: "화성 4차산업혁명캠퍼스 10,000 m² 실외 테스트 필드", en: "10,000+ m² Outdoor Proving Ground at Hongik Hwaseong Campus" } },
        { src: "assets/images/smrc-lab.jpg", caption: { ko: "홍익 SMRC 실내 트랙 및 통합 실험실", en: "Hongik SMRC Indoor Track and Integration Lab" } }
      ],
      title: { ko: "무인항공기(UAV) 자율비행 및 지상-항공 연계 모빌리티", en: "Autonomous UAV Flight and Aerial-Ground Mobility Systems" },
      short: {
        ko: "무인항공기(드론) 플랫폼 설계와 자율비행 제어, 비전·GNSS 융합 측위 및 지상 무인 이동체와의 연계 운용 기술을 연구합니다.",
        en: "UAV platform hardware, autonomous flight control, vision-GNSS localization, and cooperative operation with unmanned ground platforms."
      },
      goals: {
        ko: [
          "무인항공기(UAV) 하드웨어 구성, 자율비행 경로 계획 및 비전·센서 융합 기반 위치 추정 기술 확보",
          "지상 이동 로봇(UGV·4족보행)과 항공 이동체(UAV)를 연계한 복합 임무 운용 확장"
        ],
        en: [
          "Develop autonomous UAV hardware, flight planning, and vision-fused localization.",
          "Expand cooperative sensing and mission execution across aerial and ground unmanned platforms."
        ]
      },
      tech: {
        ko: [
          "무인항공기(UAV) 플랫폼 하드웨어 설계, 임베디드 비행 제어 및 실시간 통신",
          "컴퓨터 비전·Depth Sensing·GNSS 센서 퓨전 기반 장애물 인지 및 측위",
          "지상 대형 테스트베드 및 홍익 SMRC(10,000 m²) 실외 테스트 필드 연계 실증"
        ],
        en: [
          "UAV platform engineering, embedded flight control, and telemetry communication",
          "Computer vision, depth sensing, and GNSS sensor fusion for obstacle detection and localization",
          "Outdoor flight and ground-vehicle testing at Hongik SMRC (10,000+ m² test field)"
        ]
      },
      outcomes: {
        ko: [
          "2027학년도 드론(UAV)·보행로봇·자율주행 분야 대학원 연구 트랙 확장 운영",
          "세종대학교 우주항공시스템공학부(신희석 교수) 등 협력 대학과 공동 연구 수행"
        ],
        en: [
          "Dedicated UAV graduate research track active for 2027 admissions",
          "Joint research with partner universities including Sejong University (Prof. Heeseok Shin)"
        ]
      },
      tags: ["Autonomous UAV", "Vision & Sensor Fusion", "Aerial-Ground", "SMRC Field"],
      externalLink: { label: { ko: "드론 분야 모집 공고 (@romomo.lab)", en: "UAV Track Notice" }, href: "https://www.instagram.com/romomo.lab/reel/DbUsk6Fv5Zm/" },
      paperUrl: "https://doi.org/10.3390/act15090493"
    }
  ],

  people: {
    professor: {
      nameKo: "문희창",
      nameEn: "Heechang Moon",
      photo: "assets/images/prof-moon.jpg",
      role: { ko: "지도교수 (Professor · Principal Investigator)", en: "Professor · Principal Investigator" },
      dept: {
        ko: "홍익대학교 기계시스템디자인공학과\n일반대학원 자율주행 지능로봇 전공 · 국제디자인전문대학원(IDAS)",
        en: "Dept. of Mechanical and System Design Engineering\nAutonomous Vehicle and Intelligent Robotics · IDAS, Hongik University"
      },
      education: {
        ko: [
          "2003–2009 국민대학교 대학원 전자제어시스템 박사 (Ph.D.)",
          "2001–2003 국민대학교 대학원 전자제어시스템 석사 (M.S.)",
          "1995–2001 선문대학교 기계설계 / 제어계측 학사 (B.A.)"
        ],
        en: [
          "2003–2009 Ph.D. in Electronic Control Systems, Kookmin University",
          "2001–2003 M.S. in Electronic Control Systems, Kookmin University",
          "1995–2001 B.A. in Mechanical Design / Control & Instrumentation, Sunmoon University"
        ]
      },
      career: {
        ko: [
          "2017–현재 홍익대학교 기계시스템디자인공학과 교수 (ROMOMO Lab 지도교수)",
          "2011–2021 (주)언맨드솔루션 CTO / CEO",
          "2010–2011 University of Florida, Dept. of Mechanical & Aerospace Engineering, Researcher"
        ],
        en: [
          "2017–Present Professor, Hongik University (Director, ROMOMO Lab)",
          "2011–2021 CTO / CEO, Unmanned Solution",
          "2010–2011 Researcher, Mechanical & Aerospace Engineering, University of Florida"
        ]
      },
      honors: {
        ko: [
          "2018 대통령 표창 (제15회 자동차의 날 자동차산업발전 유공자)",
          "2017 과학기술정보통신부 장관 표창 (대한민국 ICT 대상 지능정보부문 우수상)",
          "2015 산업통상자원부 장관상 (산업융합유공자 표창장)"
        ],
        en: [
          "2018 Presidential Citation (15th Automobile Day, Automotive Industry Contribution)",
          "2017 Minister of Science and ICT Commendation (Korea ICT Award)",
          "2015 Minister of Trade, Industry and Energy Award (Industrial Convergence)"
        ]
      },
      interests: ["Distributed Control", "Autonomous Vehicles", "Quadruped & Humanoid", "UAV & PBV"],
      email: "hcmoon@hongik.ac.kr",
      phone: "+82-2-320-1650",
      office: { ko: "서울특별시 마포구 와우산로 94", en: "94 Wausan-ro, Mapo-gu, Seoul, Republic of Korea" }
    },
    partnerFaculty: [
      {
        orgKo: "세종대학교",
        orgEn: "Sejong University",
        nameKo: "신희석 교수",
        nameEn: "Prof. Heeseok Shin",
        dept: { ko: "우주항공시스템공학부", en: "Aerospace System Engineering" },
        logo: "assets/images/logos/sejong.png",
        href: "https://www.sejong.ac.kr/"
      },
      {
        orgKo: "청주대학교",
        orgEn: "Cheongju University",
        nameKo: "김명준 교수",
        nameEn: "Prof. Myeongjun Kim",
        dept: { ko: "전기제어공학과", en: "Electrical & Control Engineering" },
        logo: "assets/images/logos/cju.png",
        href: "https://www.cju.ac.kr/"
      },
      {
        orgKo: "한국생산기술연구원 (KITECH)",
        orgEn: "KITECH",
        nameKo: "조정산 박사",
        nameEn: "Dr. Jeongsan Cho",
        dept: { ko: "인간중심로봇연구부문 수석연구원", en: "Principal Researcher, Human-Centered Robotics" },
        logo: "assets/images/logos/kitech.png",
        href: "https://www.kitech.re.kr/"
      },
      {
        orgKo: "계명대학교",
        orgEn: "Keimyung University",
        nameKo: "유승열 교수",
        nameEn: "Prof. Seungyeol Yu",
        dept: { ko: "로봇공학과 · 지능제어", en: "Robotics Engineering & Intelligent Control" },
        logo: "assets/images/logos/kmu.png",
        href: "https://www.kmu.ac.kr/"
      },
      {
        orgKo: "한국폴리텍대학",
        orgEn: "Korea Polytechnics",
        nameKo: "민경무 교수",
        nameEn: "Prof. Kyungmoo Min",
        dept: { ko: "항공모빌리티과 · 센서융합", en: "Aviation Mobility & Sensor Fusion" },
        logo: "assets/images/logos/kopo.png",
        href: "https://www.kopo.ac.kr/"
      },
      {
        orgKo: "NI (National Instruments)",
        orgEn: "NI (National Instruments)",
        nameKo: "NI",
        nameEn: "NI",
        dept: { ko: "계측·제어 하드웨어 및 소프트웨어 협력", en: "Measurement & Control Systems Partner" },
        logo: "assets/images/logos/ni.png",
        href: "https://www.ni.com/"
      },
      {
        orgKo: "A2MAC1",
        orgEn: "A2MAC1",
        nameKo: "A2MAC1",
        nameEn: "A2MAC1",
        dept: { ko: "자동차 벤치마킹 · 모빌리티 데이터 협력", en: "Automotive Benchmarking & Data Partner" },
        logo: "assets/images/logos/a2mac1.svg",
        href: "https://www.a2mac1.com/"
      },
      {
        orgKo: "TRAMO",
        orgEn: "TRAMO",
        nameKo: "TRAMO",
        nameEn: "TRAMO",
        dept: { ko: "로봇 · 모빌리티 기술 협력 기관", en: "Robotics & Mobility Industry Partner" },
        logo: "assets/images/logos/tramo.svg",
        href: ""
      }
    ],
    groups: [
      {
        id: "postdoc",
        title: { ko: "박사후연구원 (Post-Doctoral Course)", en: "Post-Doctoral Researcher" },
        members: [
          { nameKo: "김봉상", nameEn: "Bongsang Kim", initials: "BK", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Autonomous / System Planning", en: "Autonomous / System Planning" } }
        ]
      },
      {
        id: "phd",
        title: { ko: "박사과정 (Ph.D. Course)", en: "Ph.D. Course" },
        members: [
          { nameKo: "황대규", nameEn: "Daekyu Hwang", initials: "DH", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "RCS / Off-road Driving Control", en: "RCS / Off-road Driving Control" } },
          { nameKo: "남일진", nameEn: "Iljin Nam", initials: "IN", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Precision Positioning / SLAM", en: "Precision Positioning / SLAM" } },
          { nameKo: "김정은", nameEn: "Jungeun Kim", initials: "JK", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Mobile Manipulator / Sensor Fusion", en: "Mobile Manipulator / Sensor Fusion" } }
        ]
      },
      {
        id: "master",
        title: { ko: "석사과정 (Master Course)", en: "Master Course" },
        members: [
          { nameKo: "이상희", nameEn: "Sanghui Lee", initials: "SL", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Multi-Robot OS / Embedded", en: "Multi-Robot OS / Embedded" } },
          { nameKo: "김동건", nameEn: "Dongkun Kim", initials: "DK", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Navigation / GPS Driving", en: "Navigation / GPS Driving" } },
          { nameKo: "류현영", nameEn: "Hyeonyeong Ryu", initials: "HR", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Autonomous Mobility Control", en: "Autonomous Mobility Control" } },
          { nameKo: "최영민", nameEn: "Youngmin Choi", initials: "YC", dept: { ko: "국제디자인전문대학원 (IDAS)", en: "IDAS · Smart Design Eng." }, track: { ko: "HRI, Robot Platform Design, UX", en: "HRI, Robot Platform Design, UX" } },
          { nameKo: "정규태", nameEn: "Kyutae Chung", initials: "KC", dept: { ko: "국제디자인전문대학원 (IDAS)", en: "IDAS · Smart Design Eng." }, track: { ko: "Mobility Platform Design", en: "Mobility Platform Design" } },
          { nameKo: "백승태", nameEn: "Seungtae Paik", initials: "SP", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "LiDAR SLAM / UWB Positioning", en: "LiDAR SLAM / UWB Positioning" } },
          { nameKo: "하승우", nameEn: "Seungwoo Ha", initials: "SH", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Path Planning & Collision Avoidance", en: "Path Planning & Collision Avoidance" } },
          { nameKo: "오영인", nameEn: "Youngin Oh", initials: "YO", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "GPS Data Correction / Drive Error", en: "GPS Data Correction / Drive Error" } },
          { nameKo: "정인선", nameEn: "Inseon Jeong", initials: "IJ", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Camera Recognition & Decision", en: "Camera Recognition & Decision" } },
          { nameKo: "김철희", nameEn: "Chulhee Kim", initials: "CK", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Platform Testing & Validation", en: "Platform Testing & Validation" } },
          { nameKo: "박경은", nameEn: "Kyeongeun Park", initials: "KP", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "Vision Processing", en: "Vision Processing" } }
        ]
      },
      {
        id: "alumni",
        title: { ko: "졸업생 (Alumni)", en: "Alumni" },
        members: [
          { nameKo: "박종학", nameEn: "Jonghak Park", initials: "JP", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "M.S. Alumni", en: "M.S. Alumni" } },
          { nameKo: "조준혁", nameEn: "Joonhyuk Cho", initials: "JC", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "M.S. Alumni", en: "M.S. Alumni" } },
          { nameKo: "윤장호", nameEn: "Jangho Yoon", initials: "JY", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "M.S. Alumni", en: "M.S. Alumni" } },
          { nameKo: "류효경", nameEn: "Hyogyeong Ryu", initials: "HR", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "M.S. Alumni", en: "M.S. Alumni" } },
          { nameKo: "국화진", nameEn: "Hwajin Kook", initials: "HK", dept: { ko: "자율주행 지능로봇 / 기계공학과", en: "Autonomous Robotics / Mech. Eng." }, track: { ko: "M.S. Alumni", en: "M.S. Alumni" } },
          { nameKo: "김결이", nameEn: "Gyeol-i Kim", initials: "GK", dept: { ko: "국제디자인전문대학원 (IDAS)", en: "IDAS · Smart Design Eng." }, track: { ko: "M.S. Alumni", en: "M.S. Alumni" } }
        ]
      }
    ],
    alumniNote: {
      ko: "2026학년도 2학기 기준 연구실 구성원 현황입니다 (박사후연구원 1명, 박사과정 3명, 석사과정 11명, 석사 졸업생 6명).",
      en: "ROMOMO Lab roster as of Fall 2026 (1 post-doctoral researcher, 3 Ph.D. students, 11 M.S. students, and 6 M.S. alumni)."
    }
  },

  publications: [
    { date: "2026.11", year: "2026", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 32(11), pp. 1477–1486", title: "다수 AMR 제어를 위한 RF 통신 환경에서의 관제시스템 구성 및 통신 인터페이스 설계", authors: "이상희 · 문희창", url: "https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003401874", sourceLabel: "원문" },
    { date: "2026.09", year: "2026", type: "intl", index: "SCIE", venue: "Sensors (MDPI) 26(18), 5983", title: "Mobile-Master-Vehicle-Based LiDAR Perception and Centralized Control of Sensor-Light Slave Vehicles", authors: "Heeseok Shin · Jeonghoon Kwak · Heechang Moon · Sangjun Bae · Nguyen Xuan Mung · Myeongjun Kim", url: "https://doi.org/10.3390/s26185983", sourceLabel: "DOI" },
    { date: "2026.09", year: "2026", type: "intl", index: "SCIE", venue: "Actuators (MDPI) 15(9), 493", title: "Backstepping-Based Recursive Virtual-Heading Path-Tracking Control for Reverse Driving of a Multi-Trailer System", authors: "Heeseok Shin · Myeongjun Kim · Heechang Moon · Jeonghoon Kwak", url: "https://doi.org/10.3390/act15090493", sourceLabel: "DOI" },
    { date: "2026.09", year: "2026", type: "journal", index: "KCI", venue: "로봇학회 논문지 21(3), pp. 379–387", title: "비정형 적설 환경 내 4족 보행 로봇의 RDDF 기반 자율주행 실험 및 성능 분석", authors: "백승태 · 김동건 · 문희창", node: "NODE12950142", url: "https://doi.org/10.7746/jkros.2026.21.3.379", sourceLabel: "DOI" },
    { date: "2026.07", year: "2026", type: "journal", index: "KCI", venue: "국방로봇학회 논문집 5(3), pp. 113–120", title: "동적 환경에서 칼만필터 기반 GNSS 위치 오류 검출 기법 연구", authors: "류효경 · 문희창", node: "NODE12911404", sourceLabel: "DBpia" },
    { date: "2026.06", year: "2026", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 32(6), pp. 753–759", title: "동적 환경에서 위치 보정을 위한 다중 GNSS 결합 알고리즘 개발", authors: "류효경 · 문희창", node: "NODE12858881", url: "https://doi.org/10.5302/J.ICROS.2026.26.0042", sourceLabel: "DOI" },
    { date: "2025.10", year: "2025", type: "journal", index: "KCI", venue: "기초조형학연구 26(5), pp. 35–47", title: "목적 기반 모빌리티(Purpose-Base Mobility, PBM) 상용화를 위한 개발 및 디자인 프로세스 제안", authors: "김결이 · 류효경 · 문희창", node: "NODE12456872", sourceLabel: "DBpia" },
    { date: "2025.06", year: "2025", type: "journal", index: "KCI", venue: "로봇학회 논문지 20(2), pp. 277–284", title: "저가형GPS 모듈의 성능 비교 및 위치 관계를 이용한 위치 보정 알고리즘 개발", authors: "류효경 · 윤장호 · 문희창", node: "NODE12188522", url: "https://doi.org/10.7746/jkros.2025.20.2.277", sourceLabel: "DOI" },
    { date: "2025.05", year: "2025", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 31(5)", title: "자율주행 로봇의 실내·외 주행을 위한 위치 인식 알고리즘 개선", authors: "조준혁 · 김봉상 · 문희창", node: "NODE12154334", sourceLabel: "DBpia" },
    { date: "2024.01", year: "2024", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 30(1)", title: "UWB 계측 모듈을 이용한 트레일러, 트랙터 간 결합 보조 시스템", authors: "박종학 · 허정웅 · 문희창", node: "NODE11654197", sourceLabel: "DBpia" },
    { date: "2023.12", year: "2023", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 29(12)", title: "실시간 객체 좌표 생성을 이용한 회피 및 전역 경로 회귀 알고리즘 개발", authors: "김태현 · 이재욱 · 문희창", node: "NODE11621144", sourceLabel: "DBpia" },
    { date: "2023.09", year: "2023", type: "journal", index: "KCI", venue: "로봇학회 논문지 18(3), pp. 299–307", title: "후륜 독립 구동 인 휠 모터의 능동적 조향각 생성을 통한 2WS/2WD In-Wheel 플랫폼의 최소회전 반경 감소", authors: "김태현 · 황대규 · 김봉상 · 이성희 · 문희창", node: "NODE11502507", url: "https://doi.org/10.7746/jkros.2023.18.3.299", sourceLabel: "DOI" },
    { date: "2023.09", year: "2023", type: "journal", index: "KCI", venue: "로봇학회 논문지 18(3)", title: "차동 구동형 로봇의 비정형 환경 주행 경로 추종 성능 향상을 위한 Pure pursuit와 속도 계획의 융합 알고리즘", authors: "김봉상 · 이규호 · 백승범 · 이성희 · 문희창", node: "NODE11502501", sourceLabel: "DBpia" },
    { date: "2023.04", year: "2023", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 29(4)", title: "실시간 객체 검출을 위한 LiDAR와 정밀도로지도 병합 및 GNSS 헤딩 캘리브레이션", authors: "심홍석 · 백승범 · 이재욱 · 문희창", node: "NODE11266665", sourceLabel: "DBpia" },
    { date: "2023.03", year: "2023", type: "journal", index: "KCI", venue: "전자공학회논문지 60(3)", title: "Depth Camera와 GPS를 활용한 실시간 객체 좌표 생성 알고리즘 개발", authors: "이재욱 · 김태현 · 류재규 · 문희창", node: "NODE11230002", sourceLabel: "DBpia" },
    { date: "2023.02", year: "2023", type: "conference", index: "CONF", venue: "한국HCI학회 학술대회", title: "횡단 보조 로봇 행동 디자인을 위한 서비스 및 자율주행 시스템 설계", authors: "김나현 · 나상수 · 김후 · 박기철 · 문희창", node: "NODE11229886", sourceLabel: "DBpia" },
    { date: "2022.12", year: "2022", type: "journal", index: "KCI", venue: "전자공학회논문지 59(12)", title: "경로점 기반 자율주행 배달 로봇의 주행 안정성을 위한 GPS 모듈과 SLAM 모듈의 비교 연구", authors: "김봉상 · 남일진 · 류제규 · 문희창", node: "NODE11179178", sourceLabel: "DBpia" },
    { date: "2022.11", year: "2022", type: "conference", index: "CONF", venue: "한국자동차공학회 추계학술대회 및 전시회", title: "자율주행 모빌리티의 도심지 주행 기술 향상을 위한 디지털 트윈 환경과 연동 연구", authors: "김현태 · 김봉상 · 문희창 · 류제규", node: "NODE11220509", sourceLabel: "DBpia" },
    { date: "2022.11", year: "2022", type: "conference", index: "CONF", venue: "한국자동차공학회 추계학술대회 및 전시회", title: "사용자와 인터렉션을 위한 자율주행 안심귀갓길 로봇 시스템 설계", authors: "이규호 · 백승범 · 김봉상 · 김현태 · 문희창 · 류제규", node: "NODE11220507", sourceLabel: "DBpia" },
    { date: "2022.07", year: "2022", type: "journal", index: "KCI", venue: "국방로봇학회 논문집 1(2)", title: "자율주행 순찰 로봇을 위한 경로 추종과 차선 인식 통합 주행 알고리즘 개발", authors: "이재욱 · 최효혁 · 문희창", node: "NODE11202247", sourceLabel: "DBpia" },
    { date: "2022.06", year: "2022", type: "journal", index: "KCI", venue: "로봇학회 논문지 17(2), pp. 142–150", title: "농업용 무한궤도형 자율주행 플랫폼의 경로 추종 및 추종 성능 향상을 위한 가변형 전방 주시거리 알고리즘 개발", authors: "이규호 · 김봉상 · 최효혁 · 문희창", node: "NODE11063714", url: "https://doi.org/10.7746/jkros.2022.17.2.142", sourceLabel: "DOI" },
    { date: "2022.03", year: "2022", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 28(3)", title: "딥러닝을 활용한 딜레마 존에서의 차량 속도 제어", authors: "이재욱 · 김봉상 · 심홍석 · 최효혁 · 문희창", node: "NODE11040241", sourceLabel: "DBpia" },
    { date: "2022.02", year: "2022", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 28(2)", title: "Solid-State LiDAR 기반 밭 농업용 자율주행 로봇의 두둑 감지를 통한 실시간 주행 경로 생성 알고리즘", authors: "백승범 · 김봉상 · 이재욱 · 문희창", node: "NODE11028955", sourceLabel: "DBpia" },
    { date: "2022.02", year: "2022", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 28(2)", title: "내장 그래픽 칩 기반 머신 러닝과 딥러닝의 알고리즘 융합을 활용한 실시간 교통 신호인지", authors: "이재욱 · 백승범 · 최은지 · 문희창", node: "NODE11028948", sourceLabel: "DBpia" },
    { date: "2021.11", year: "2021", type: "journal", index: "SCOPUS", venue: "제어로봇시스템학회 논문지 27(11)", title: "블랙아이스 사전 예측과 능동 속도 제어를 위한 노면 젖음 감지 센서의 활용 방안 연구", authors: "황대규 · 김봉상 · 이규호 · 심홍석 · 문희창", node: "NODE10623186", sourceLabel: "DBpia" },
    { date: "2021.10", year: "2021", type: "conference", index: "CONF", venue: "ICCAS 2021", title: "Suggestion on the Practical Human Robot Interaction Design for the Autonomous Driving Disinfection Robot", authors: "Bongsang Kim · Nahyun Kim · Insung Kang · Myeonghun Sim · Jungeun Seok · Sehyun Lim · Heechang Moon", node: "NODE11024754", sourceLabel: "DBpia" },
    { date: "2020.09", year: "2020", type: "journal", index: "KCI", venue: "로봇학회 논문지 15(3), pp. 221–228", title: "4륜 독립구동형 농업용 플랫폼의 주행 궤적 추종 성능 향상을 위한 휠 슬립 검출 및 보상제어 알고리즘 연구", authors: "김봉상 · 조성우 · 문희창", node: "NODE10475061", url: "https://doi.org/10.7746/jkros.2020.15.3.221", sourceLabel: "DOI" },
    { date: "2020.03", year: "2020", type: "journal", index: "KCI", venue: "드라이브·컨트롤 17(1)", title: "농작업 부하 데이터를 활용한 80 kW급 전기구동 AWD 트랙터의 시뮬레이션 모델 개발", authors: "백승윤 · 김완수 · 김연수 · 김용주 · 박철규 · 안수철 · 문희창 · 김봉상", node: "NODE09310742", sourceLabel: "DBpia" },
    { date: "2019.02", year: "2019", type: "intl", index: "SCIE", venue: "Biosystems Engineering 178, pp. 70–85", title: "Application of a 3D tractor-driving simulator for slip estimation-based path-tracking control of auto-guided tillage operation", authors: "Xiongzhe Han · Hak-Jin Kim · Chan Woo Jeon · Hee Chang Moon · Jung Hun Kim · Il-Hwan Seo", url: "https://doi.org/10.1016/j.biosystemseng.2018.11.003", sourceLabel: "DOI" },
    { date: "2017.03", year: "2017", type: "intl", index: "SCIE", venue: "Int. J. Agric. & Biol. Eng. (IJABE) 10(2), pp. 123–131", title: "Development of a low-cost GPS/INS integrated system for tractor automatic navigation", authors: "Xiongzhe Han · Hak-Jin Kim · Chan Woo Jeon · Hee Chang Moon · Jung Hun Kim", url: "https://doi.org/10.3965/j.ijabe.20171002.3070", sourceLabel: "DOI" }
  ],

  news: [
    {
      id: "news-2026-mrs",
      date: "2026.12.18",
      category: "award",
      catLabel: { ko: "수상", en: "Award" },
      image: "assets/images/mrs-award.jpg",
      featured: true,
      gallery: [
        "assets/images/mrs-award.jpg",
        "assets/images/mrs-talk-kim.jpg",
        "assets/images/mrs-talk-paik.jpg",
        "assets/images/mrs-talk-lee.jpg",
        "assets/images/mrs-cert.jpg"
      ],
      title: {
        ko: "2026 제6회 국방로봇학회 학술대회 구두발표 3편 및 우수포스터상 수상",
        en: "Three Oral Presentations and Best Poster Award at 6th Defense Robotics Conference"
      },
      summary: {
        ko: "제주 부영호텔에서 열린 제6회 국방로봇학회 학술대회에서 김정은(전방 지형 거칠기 기반 능동 속도 제어), 이상희(RF 기반 다중 무인 플랫폼 중앙 관제), 백승태(LiDAR-IMU 3D 매핑 궤적 왜곡 분석 및 개선) 연구원이 구두발표를 수행했으며, 김봉상·윤장호·문희창 연구팀이 휠 슬립 검출 및 차동 잠금장치 제어 시스템 연구로 우수포스터상을 수상했습니다.",
        en: "At the 6th Defense Robotics Conference in Jeju, Jungeun Kim, Sanghui Lee, and Seungtae Paik presented three oral papers, and Bongsang Kim, Jangho Yoon, and Heechang Moon received a Best Poster Award for wheel-slip detection and differential-lock control."
      },
      href: "https://www.instagram.com/romomo.lab/p/DhHXazUkvmq/",
      linkLabel: { ko: "학회 발표 기록 (@romomo.lab)", en: "View Conference Record" }
    },
    {
      id: "news-2026-roborace-3",
      date: "2026.10.03",
      category: "award",
      catLabel: { ko: "수상", en: "Award" },
      image: "assets/images/roborace3-team.jpg",
      featured: false,
      gallery: [
        "assets/images/roborace3-team.jpg",
        "assets/images/roborace3-paddock.jpg",
        "assets/images/roborace3-car11.jpg",
        "assets/images/roborace3-track.jpg",
        "assets/images/roborace3-night-repair.jpg"
      ],
      title: {
        ko: "2026 자율주행 로봇레이스 3차대회(충북대 C-Track) 참가 및 입상 (ROMOMO #82 · ROMO-Race #11)",
        en: "2026 Autonomous Robot Race Round 3 (C-Track): Team ROMOMO #82 and ROMO-Race #11"
      },
      summary: {
        ko: "충북대학교 오창캠퍼스 C-Track에서 열린 2026 자율주행 로봇레이스 3차대회(10.01–10.03)에 홍익대학교 ROMOMO(#82)와 ROMO-Race(#11) 2개 팀이 출전해 현장 정비와 트랙 주행을 완주하고 노력상을 수상했습니다.",
        en: "Competing at Chungbuk National University Ochang Campus C-Track (Oct 1–3, 2026), Hongik University ROMOMO (#82) and ROMO-Race (#11) completed on-track autonomous racing and earned the Effort Award."
      },
      href: "https://www.instagram.com/romomo.lab/",
      linkLabel: { ko: "연구실 소식 보기 (@romomo.lab)", en: "Lab Updates (@romomo.lab)" }
    },
    {
      id: "news-2026-recruit-legged",
      date: "2026.09.24",
      category: "recruit",
      catLabel: { ko: "모집", en: "Recruit" },
      image: "assets/images/smrc-lab.jpg",
      featured: false,
      title: {
        ko: "2027학년도 대학원생(석·박사) 모집 안내 (보행로봇·무인항공기·자율주행 분야)",
        en: "2027 Graduate Admissions Notice (Legged Robotics, UAV, and Autonomous Driving)"
      },
      summary: {
        ko: "홍익대학교 일반대학원 자율주행 지능로봇 전공 및 국제디자인전문대학원(IDAS)에서 보행로봇, 무인항공기(UAV), 자율주행 측위·제어, 모빌리티 디자인 분야 석·박사 신입생을 모집합니다. 등록금 지원 및 국책 연구과제 참여가 가능합니다.",
        en: "Applications are open for M.S. and Ph.D. positions in legged robotics, UAVs, autonomous localization and control, and mobility design, with tuition support and national R&D project participation."
      },
      href: "contact.html#recruiting",
      linkLabel: { ko: "모집 요강 보기", en: "Admissions Guide" }
    },
    {
      id: "news-2026-roborace",
      date: "2026.05.24",
      category: "award",
      catLabel: { ko: "수상", en: "Award" },
      image: "assets/images/roborace-team-award.jpg",
      featured: true,
      gallery: [
        "assets/images/roborace-team-award.jpg",
        "assets/images/roborace-two-cars.jpg",
        "assets/images/roborace-car-drive.jpg",
        "assets/images/roborace-pit.jpg",
        "assets/images/roborace-certs.jpg"
      ],
      title: {
        ko: "2026 자율주행 로봇레이스 2차대회 우수상(ROMOMO) · 장려상(ROMO-Race) 수상",
        en: "Excellence (ROMOMO) and Encouragement (ROMO-Race) Awards at 2026 Autonomous Robot Race"
      },
      summary: {
        ko: "2026 자율주행 로봇레이스 2차대회 경기부문에 자체 제작한 1/2 스케일 자율주행 레이싱 차량 2대(#82, #11)로 출전하여 홍익대학교 ROMOMO 팀이 우수상, ROMO-Race 팀이 장려상을 수상했습니다.",
        en: "Competing with two in-house 1/2-scale autonomous racing vehicles (#82 and #11) at the 2026 Autonomous Robot Race (2nd round), Team ROMOMO won the Excellence Award and Team ROMO-Race received the Encouragement Award."
      },
      href: "https://www.instagram.com/romomo.lab/p/DZ9LFLXycb8/",
      linkLabel: { ko: "수상 기록 보기 (@romomo.lab)", en: "View Award Post" }
    },
    {
      id: "news-2026-ev",
      date: "2026.03.27",
      category: "award",
      catLabel: { ko: "수상", en: "Award" },
      image: "assets/images/ev-hirace-team.jpg",
      featured: false,
      gallery: [
        "assets/images/ev-hirace-team.jpg",
        "assets/images/ev-10th-team.jpg",
        "assets/images/ev-10th-track.jpg",
        "assets/images/ev-5th-cars.jpg",
        "assets/images/ev-grid.jpg"
      ],
      title: {
        ko: "제5회 국제 대학생 EV 자율주행 경진대회(제주) 최우수상 및 1/10 부문 장려상 2팀 수상",
        en: "Top Excellence and Two 1/10-Scale Awards at 5th International Student Autonomous EV Competition"
      },
      summary: {
        ko: "제주신화월드에서 열린 제5회 국제 대학생 EV 자율주행 경진대회(1/2·1/5·1/10 스케일)에서 홍익대학교 Hi-Race 및 ROMOMO Lab 팀이 최우수상과 1/10 부문 장려상(2팀)을 수상했습니다.",
        en: "At the 5th International Student Autonomous EV Competition in Jeju, Hongik University Hi-Race and ROMOMO Lab teams earned Top Excellence and two 1/10-scale Encouragement awards."
      },
      href: "https://www.hellot.net/news/article.html?no=110010",
      linkLabel: { ko: "관련 기사 보기", en: "Read Article" }
    },
    {
      id: "news-2026-kros",
      date: "2026.02.07",
      category: "award",
      catLabel: { ko: "수상", en: "Award" },
      image: "assets/images/kroc-team.jpg",
      featured: true,
      gallery: [
        "assets/images/kroc-team.jpg",
        "assets/images/kroc-award.jpg",
        "assets/images/romodog-snow.jpg",
        "assets/images/romodog-snow-2.jpg",
        "assets/images/romodog-field-team.jpg"
      ],
      title: {
        ko: "ROMODOG 팀, 제21회 한국로봇종합학술대회(KRoC 2026) 사족보행 자율주행 부문 대상 수상",
        en: "Team ROMODOG Wins Grand Prize in Quadruped Autonomous Division at KRoC 2026"
      },
      summary: {
        ko: "강원도 알펜시아 컨벤션센터에서 열린 제21회 한국로봇종합학술대회(KRoC 2026)에서 김동건·백승태·이상희·정규태·최영민 연구원으로 구성된 ROMODOG 팀이 자체 알고리즘, 제어기 및 LiDAR 기반 자율주행 시스템으로 사족보행 자율주행 부문 대상을 수상했습니다.",
        en: "At the 21st Korea Robotics Society Annual Conference (KRoC 2026, Alpensia Convention Center), Team ROMODOG won the Grand Prize in the Quadruped Autonomous division with an in-house LiDAR localization and control system."
      },
      href: "https://www.youtube.com/watch?v=8gM2MDpp5_k",
      linkLabel: { ko: "대회 예선 영상 보기 (YouTube)", en: "Watch Qualification Video (YouTube)" }
    },
    {
      id: "news-2025-sdf",
      date: "2025.11.14",
      category: "exhibition",
      catLabel: { ko: "전시", en: "Expo" },
      image: "assets/images/rofarm-booth.jpg",
      featured: false,
      title: {
        ko: "2025 서울디자인페스티벌 목적 기반 로봇 플랫폼 ROFARM 전시",
        en: "ROFARM Purpose-Based Robot Platform Exhibited at Seoul Design Festival 2025"
      },
      summary: {
        ko: "기계시스템디자인공학과와 국제디자인전문대학원(IDAS)이 공동 개발한 농업·작업 보조용 모듈형 로봇 플랫폼 ROFARM을 서울디자인페스티벌에 출품했습니다.",
        en: "Exhibited ROFARM, a modular agricultural and labor-assist robot co-developed by Mechanical Engineering and Hongik IDAS, at Seoul Design Festival 2025."
      },
      href: "https://seoul.designfestival.co.kr/",
      linkLabel: { ko: "행사 안내 페이지", en: "Event Website" }
    }
  ],

  history: [
    {
      year: "2026",
      title: { ko: "KRoC 대상 · 국방로봇학회 우수포스터상 · SCIE/SCOPUS 논문 게재", en: "KRoC Grand Prize, MRS Best Poster Award & SCIE/SCOPUS Publications" },
      desc: {
        ko: "한국로봇종합학술대회 사족보행 부문 대상, 제5회 국제 대학생 EV 자율주행 최우수상, 제6회 국방로봇학회 우수포스터상 수상 및 MDPI(Sensors·Actuators)·ICROS(SCOPUS) 등 6편 게재",
        en: "KRoC Quadruped Grand Prize, EV Autonomous Top Excellence Award, 6th MRS Best Poster Award, and six journal articles including MDPI Sensors, Actuators, and Journal of ICROS."
      }
    },
    {
      year: "2025",
      title: { ko: "ROFARM · ROMOB 전시 및 목적기반모빌리티(PBM) 연구", en: "ROFARM & ROMOB Exhibitions and PBM Research" },
      desc: {
        ko: "서울디자인페스티벌 ROFARM 출품, 서울모빌리티쇼 ROMOB 전시, 다중 GNSS 위치 보정 및 PBM 개발 프로세스 논문 3편 게재",
        en: "Exhibited ROFARM at Seoul Design Festival and ROMOB at Seoul Motor Show; published three journal papers on GNSS localization and PBM design."
      }
    },
    {
      year: "2022–2024",
      title: { ko: "ROMOMO Lab 확장 개편 및 다중 플랫폼 연구 확대", en: "Expansion as ROMOMO Lab" },
      desc: {
        ko: "HIUSLab에서 ROMOMO Lab(Robot · Mobility · Motors)으로 확장 개편하고 홍익 SMRC(화성) 테스트 필드 구축, 국방 경계 UGV·인휠 독립구동·농업 로봇 논문 15편 이상 발표",
        en: "Expanded from HIUSLab to ROMOMO Lab, established Hwaseong SMRC outdoor test operations, and published over 15 papers across UGV, in-wheel steering, and agricultural robotics."
      }
    },
    {
      year: "2017",
      title: { ko: "홍익대학교 HIUSLab 설립", en: "Establishment of HIUSLab at Hongik University" },
      desc: {
        ko: "홍익대학교 기계시스템디자인공학과 기반 무인·자율주행 이동 시스템 연구실 출범",
        en: "Founded the unmanned and autonomous mobility research group in the Department of Mechanical and System Design Engineering at Hongik University."
      }
    }
  ],

  facilities: [
    {
      image: "assets/images/smrc-lab.jpg",
      name: { ko: "홍익 SMRC (화성) 및 실내 트랙", en: "Hongik SMRC (Hwaseong) & Indoor Track" },
      desc: { ko: "자율주행 셔틀, 스케일 레이싱 차량 및 로봇 제작·주행 시험이 가능한 실내 트랙 및 조립 공간", en: "Indoor autonomous driving track and integration hangar for shuttles, scale race vehicles, and mobile robots." }
    },
    {
      image: "assets/images/smrc-field.jpg",
      name: { ko: "10,000 m² 실외 테스트 필드", en: "10,000+ m² Outdoor Test Field" },
      desc: { ko: "화성시 효행구 효행로 399 홍익대학교 4차산업혁명캠퍼스 내 10,000 m² 규모 실외 포장·비포장 주행 시험장", en: "Over 10,000 m² of paved and off-road outdoor proving ground at Hongik University Hwaseong Campus (399 Hyohaeng-ro)." }
    },
    {
      image: "assets/images/platforms-fleet.jpg",
      name: { ko: "12종 이상 자율주행 플랫폼 보유", en: "12+ Owned Autonomous Platforms" },
      desc: { ko: "LV3 자율주행차(쏘나타), LV5 자율주행셔틀(국산·미국), 4족보행·휴머노이드, ERP-42, 국방 UGV, 배달·농업 로봇 등", en: "LV3 car (Sonata), LV5 shuttles, quadruped and humanoid robots, ERP-42, defense UGV, delivery and agricultural robots." }
    },
    {
      image: "assets/images/facilities-seoul-paju.jpg",
      name: { ko: "서울 연구실 · RMM 파주 팩토리 · Mobile Lab", en: "Seoul Lab, Paju Factory & Mobile Lab" },
      desc: { ko: "서울캠퍼스 연구실·프로토타이핑 랩, 대형 차대 제작용 파주 팩토리 및 현장 운송·관제용 Mobile Lab 운영", en: "Seoul campus research/prototyping labs, Paju chassis fabrication workshop, and an instrumented Mobile Lab." }
    }
  ],

  /* Curated Event Photo Archive (Used in Home "Lab in Action" & News Photo Gallery) */
  photoArchive: [
    { src: "assets/images/kroc-team.jpg", group: "kroc", date: "2026.02", title: { ko: "제21회 KRoC 2026 대상 수상 ROMODOG 팀", en: "KRoC 2026 Grand Prize Team ROMODOG" } },
    { src: "assets/images/roborace-team-award.jpg", group: "roborace", date: "2026.05", title: { ko: "2026 자율주행 로봇레이스 2차대회 우수상·장려상", en: "2026 Autonomous Robot Race Round 2 Awards" } },
    { src: "assets/images/roborace3-night-repair.jpg", group: "roborace", date: "2026.10", title: { ko: "자율주행 로봇레이스 3차대회 야간 현장 정비", en: "Nighttime Field Repair at Robot Race Round 3" } },
    { src: "assets/images/mrs-award.jpg", group: "mrs", date: "2026.12", title: { ko: "제6회 국방로봇학회 우수포스터상 시상", en: "Best Poster Award at 6th Defense Robotics Conf." } },
    { src: "assets/images/ev-hirace-team.jpg", group: "ev", date: "2026.03", title: { ko: "제5회 국제 대학생 EV 자율주행 홍익대 Hi-Race (1/2)", en: "5th Autonomous EV Competition Hi-Race Team" } },
    { src: "assets/images/romodog-snow.jpg", group: "kroc", date: "2026.02", title: { ko: "ROMODOG 적설 비정형 코스 자율주행", en: "ROMODOG Snow Course Autonomous Navigation" } },
    { src: "assets/images/kroc-award.jpg", group: "kroc", date: "2026.02", title: { ko: "KRoC 2026 사족보행 자율주행 부문 대상 시상식", en: "KRoC 2026 Grand Prize Ceremony" } },
    { src: "assets/images/romodog-field-team.jpg", group: "kroc", date: "2026.02", title: { ko: "KRoC 2026 야외 적설 코스 주행 모니터링", en: "Outdoor Snow Course Telemetry Monitoring" } },
    { src: "assets/images/roborace-car-drive.jpg", group: "roborace", date: "2026.05", title: { ko: "ROMOMO #82 자율주행 레이싱 차량 트랙 주행", en: "ROMOMO #82 Autonomous Vehicle Track Run" } },
    { src: "assets/images/roborace3-team.jpg", group: "roborace", date: "2026.10", title: { ko: "2026 자율주행 로봇레이스 3차대회 단체 입상", en: "2026 Robot Race Round 3 Group Photo" } },
    { src: "assets/images/roborace3-paddock.jpg", group: "roborace", date: "2026.10", title: { ko: "충북대 C-Track 홍익대 ROMO-Race #11 · ROMOMO #82 피트", en: "Hongik Paddock at Chungbuk Univ. C-Track" } },
    { src: "assets/images/roborace-certs.jpg", group: "roborace", date: "2026.05", title: { ko: "로봇레이스 2차대회 우수상·장려상 상장", en: "Robot Race Round 2 Award Certificates" } },
    { src: "assets/images/ev-10th-team.jpg", group: "ev", date: "2026.03", title: { ko: "제5회 국제 EV 자율주행 1/10 부문 홍익대 1·2팀", en: "5th Autonomous EV 1/10-Scale Hongik Teams" } },
    { src: "assets/images/ev-5th-cars.jpg", group: "ev", date: "2026.03", title: { ko: "1/5 스케일 자율주행 차량 현장 세팅", en: "1/5-Scale Autonomous Vehicle Field Setup" } },
    { src: "assets/images/ev-grid.jpg", group: "ev", date: "2026.03", title: { ko: "제주신화월드 1/2 스케일 자율주행 스타트 그리드", en: "1/2-Scale Starting Grid in Jeju" } },
    { src: "assets/images/mrs-talk-kim.jpg", group: "mrs", date: "2026.12", title: { ko: "제6회 국방로봇학회 구두발표 (김정은)", en: "MRS Conference Oral Talk (Jungeun Kim)" } },
    { src: "assets/images/mrs-talk-lee.jpg", group: "mrs", date: "2026.12", title: { ko: "제6회 국방로봇학회 구두발표 (이상희)", en: "MRS Conference Oral Talk (Sanghui Lee)" } },
    { src: "assets/images/mrs-talk-paik.jpg", group: "mrs", date: "2026.12", title: { ko: "제6회 국방로봇학회 구두발표 (백승태)", en: "MRS Conference Oral Talk (Seungtae Paik)" } },
    { src: "assets/images/rofarm-booth.jpg", group: "exhibit", date: "2025.11", title: { ko: "서울디자인페스티벌 ROFARM 전시 부스", en: "ROFARM Booth at Seoul Design Festival" } },
    { src: "assets/images/romob-stage.jpg", group: "exhibit", date: "2025.10", title: { ko: "ROMOB 투명 LED 사이니지 로봇 무대 시연", en: "ROMOB Transparent LED Robot Showcase" } }
  ],

  /* Official YouTube Channel Videos (Actual Competition & Lab Driving Runs Only) */
  videos: [
    {
      id: "cahQcXVDCqw",
      date: "2026.06.01",
      tag: { ko: "로봇레이스 2차", en: "Robot Race R2" },
      title: { ko: "2026 자율주행 로봇 레이스 2차 대회 (05.22–05.24)", en: "2026 Autonomous Robot Race Round 2 Highlights" }
    },
    {
      id: "MfqZ8YK5eiY",
      date: "2026.05.21",
      tag: { ko: "연습 주행", en: "Practice Run" },
      title: { ko: "2026 자율주행 로봇 레이스 2차 대회 ROMOMO Lab 연습 주행", en: "ROMOMO Lab Practice Run for 2026 Autonomous Robot Race R2" }
    },
    {
      id: "poYCSFmZJAE",
      date: "2026.06.17",
      tag: { ko: "1/10 스케일", en: "1/10 Scale" },
      title: { ko: "1/10 자율주행 로봇 레이싱 경진대회 (Camera + LiDAR 주행)", en: "1/10 Autonomous Robot Racing (Camera + LiDAR Navigation)" }
    },
    {
      id: "8gM2MDpp5_k",
      date: "2026.02.05",
      tag: { ko: "KRoC 2026", en: "KRoC 2026" },
      title: { ko: "2026 한국로봇학회(KRoC) 4족보행 로봇 경주 대회 예선", en: "KRoC 2026 Quadruped Robot Racing Qualification" }
    },
    {
      id: "Z0FAuV22bIg",
      date: "2026.04.01",
      tag: { ko: "국제 EV 대회", en: "EV Comp." },
      title: { ko: "2026 제5회 국제 대학생 EV 자율주행 경진대회", en: "2026 5th International Student Autonomous EV Competition" }
    },
    {
      id: "0ip6OlUg1xs",
      date: "2025.05.29",
      tag: { ko: "로봇레이스 1차", en: "Robot Race R1" },
      title: { ko: "2025 자율주행 로봇 레이싱 1차 대회", en: "2025 Autonomous Robot Racing 1st Competition" }
    }
  ],

  partners: [
    { name: "홍익대학교", sub: { ko: "Hongik University", en: "Hongik University" }, logo: "assets/images/logos/hongik.svg", href: "https://www.hongik.ac.kr/" },
    { name: "제어로봇시스템학회", sub: { ko: "ICROS", en: "ICROS" }, logo: "assets/images/logos/icros.png", href: "https://icros.org/main/" },
    { name: "한국로봇학회", sub: { ko: "KROS", en: "KROS" }, logo: "assets/images/logos/kros.png", href: "https://kros.org/" },
    { name: "국방로봇학회", sub: { ko: "MRS · 국방로봇학회", en: "Military Robotics Society" }, logo: "assets/images/logos/mrs.svg", href: "https://mrs.or.kr/" },
    { name: "DBpia", sub: { ko: "연구실 논문 아카이브", en: "Publication Archive" }, logo: "assets/images/logos/dbpia.png", href: "https://www.dbpia.co.kr/author/authorDetail?ancId=5456060" },
    { name: "홍익대 IDAS", sub: { ko: "국제디자인전문대학원", en: "Smart Design Eng." }, logo: "assets/images/logos/idas.svg", href: "https://idas.hongik.ac.kr/" }
  ]
};
