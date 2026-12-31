# ROMOMO Lab Official Website (`https://romomolab.com`)

홍익대학교 **ROMOMO Lab (Robot · Mobility · Motors)** 공식 홈페이지 저장소입니다.  
별도 빌드 과정 없는 순수 정적 사이트(`dist/`)이며, `main` 브랜치에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 자동으로 **GitHub Pages (`https://romomolab.com`)** 에 배포합니다.

## 디렉토리 구조

```text
.
├── .github/workflows/deploy.yml      # main 푸시 시 dist/ 자동 배포
├── dist/                             # 실제 배포되는 정적 웹사이트 루트
│   ├── CNAME                         # 커스텀 도메인 (romomolab.com)
│   ├── .nojekyll
│   ├── robots.txt & sitemap.xml
│   ├── index.html                    # 메인 (히어로·3D CAD·소식·논문·연구·현장 기록·유튜브 영상)
│   ├── about.html                    # 연구실 소개·인프라·연혁
│   ├── research.html                 # 6대 로드맵 & 통합 연구/플랫폼
│   ├── people.html                   # 지도교수·연구원·졸업생
│   ├── publications.html             # SCIE·SCOPUS·KCI·학술대회 논문 아카이브
│   ├── news.html                     # 주요 소식·포토 갤러리·유튜브 영상·@romomo.lab 피드
│   ├── contact.html                  # 대학원생 모집·산학협력·캠퍼스 지도
│   └── assets/
│       ├── css/                      # layout.css, main.css, subpage.css
│       ├── js/                       # data.js, common.js, hero3d.js
│       ├── data/instagram_feed.json  # @romomo.lab 인스타그램 연동 데이터
│       ├── images/                   # 현장 사진 및 인스타 커버(images/insta/)
│       └── models/romomo-car.glb     # 3D CAD 자율주행 플랫폼 모델
└── scripts/
    └── sync_instagram.py             # 인스타그램 피드 추가/동기화 유틸리티
```

## 로컬 미리보기

```bash
python -m http.server 4173 --directory dist
```

브라우저에서 `http://localhost:4173` 으로 확인합니다.

## 콘텐츠 업데이트 및 배포 방법

1. **논문 / 연구 / 구성원 / 소식 / 유튜브 영상 수정**: `dist/assets/js/data.js` 편집
2. **인스타그램(`@romomo.lab`) 게시물 추가**: `dist/assets/data/instagram_feed.json` 편집 또는 `scripts/sync_instagram.py` 실행
3. **변경 사항 반영 (자동 배포)**:
   ```bash
   git add .
   git commit -m "Update lab news and publications"
   git push origin main
   ```
   푸시 후 약 1분 이내에 `https://romomolab.com` 에 자동 반영됩니다.
