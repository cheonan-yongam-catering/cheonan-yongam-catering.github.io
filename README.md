# 이디야커피 천안용암사거리점 케이터링 홈페이지

정적 HTML/CSS/JavaScript로 제작되어 GitHub Pages에서 별도 서버 없이 배포할 수 있습니다.

## 파일 구성
- `index.html` : 페이지 내용
- `style.css` : 디자인 및 모바일 반응형 스타일
- `script.js` : 모바일 메뉴와 매장 전화번호 설정

## 배포 전 반드시 수정할 내용
1. `script.js`의 `STORE_PHONE` 값과 `index.html`의 전화번호·주소가 실제 매장 정보와 일치하는지 최종 확인합니다. 현재 공개된 매장 정보(전화 070-7543-7696, 주소 충남 천안시 서북구 쌍용1길 21)를 우선 반영했습니다.
2. `index.html`의 서비스 소개, 이용 조건, 장비 대여 안내가 실제 매장 운영 기준과 일치하는지 확인합니다.
3. 필요하면 주소, 운영시간, 실제 케이터링 메뉴 및 가격을 추가합니다. 현재 파일에는 확인되지 않은 가격·메뉴·주소를 임의로 넣지 않았습니다.

## GitHub Pages 배포 방법
1. GitHub에 로그인하고 우측 상단 `+` → `New repository`를 누릅니다.
2. Repository name에 `cheonan-yongam-catering`을 입력하고 `Public`으로 생성합니다.
3. 저장소 화면에서 `Add file` → `Upload files`를 선택합니다.
4. 압축을 푼 폴더 안의 `index.html`, `style.css`, `script.js`, `README.md`를 업로드합니다. 폴더째 업로드하지 말고 파일들이 저장소 최상위에 보이도록 합니다.
5. `Commit changes`를 누릅니다.
6. 저장소의 `Settings` → 왼쪽 `Pages`로 이동합니다.
7. `Build and deployment`에서 `Deploy from a branch`를 선택합니다.
8. Branch는 `main`, Folder는 `/ (root)`로 선택하고 `Save`를 누릅니다.
9. 잠시 기다린 뒤 Pages 화면에 표시되는 주소로 접속합니다.

예상 주소: `https://깃허브아이디.github.io/cheonan-yongam-catering/`

## 수정 방법
- 문구 수정: `index.html`에서 해당 문장을 변경하고 Commit changes
- 색상·간격 수정: `style.css`에서 변경
- 전화번호 수정: `script.js`의 `STORE_PHONE` 값 변경

※ GitHub Pages는 정적 사이트 호스팅입니다. 현재 문의 버튼은 전화 연결용이며, 온라인 신청서 접수·결제·주문 관리 기능은 포함하지 않았습니다.
