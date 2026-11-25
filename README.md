# 곱셈구구 두더지 잡기

2학년 곱셈구구 연습용 두더지 잡기 웹앱. 서버·로그인 없이 정적 파일만으로 돌아간다.

## 파일 구성

| 파일 | 맡은 일 |
| --- | --- |
| `index.html` | 화면 뼈대(점수판, 문제판, 게임판, 설정·결과 카드) |
| `css/base.css` | 농장 색, 글꼴, 배경 풍경, 버튼 |
| `css/hud.css` | 나무 간판 문제판, 에너지·점수·콤보 알약, 오른쪽 위 버튼 |
| `css/board.css` | 통나무 울타리, 흙밭, 조약돌 구멍, 두더지, 망치 |
| `css/screens.css` | 설정·결과 카드 |
| `js/main.js` | 시작점. 모듈을 서로 연결 |
| `js/controls.js` | 오른쪽 위 버튼(그만, 소리, 전체 화면) |
| `js/game.js` | 한 판 진행, 정답·오답 처리, 점수·콤보 |
| `js/energy.js` | 에너지 감소·회복(레벨별 속도), 0이 되면 게임 끝 |
| `js/level.js` | 레벨 1~5(새싹→해바라기), 레벨 업 축하, 하루 하늘 |
| `js/board.js` | 두더지 그리기, 올리기·내리기, 효과 |
| `js/questions.js` | 문제 뽑기, 헷갈리는 오답 만들기 |
| `js/hud.js` | 점수·콤보·문제판·알림 표시 |
| `js/setup-screen.js` | 설정 화면, 현재 설정 |
| `js/result.js` | 결과 화면, 최고 점수 |
| `js/sound.js` | 효과음, 문제 읽어 주기 |
| `js/store.js` | 브라우저 저장소 읽기·쓰기 |

## 그림(img/)

배경, 울타리 흙밭, 구멍, 두더지 4종(평소·웃는 얼굴), 나무 간판, 아이콘, 레벨 식물 5단계는 Canva AI로 만든 그림이다(작업 디자인: https://canva.link/3wgwsndrwf0v065). `dirt.webp`(흙 무늬), `hole-front.webp`(구멍 앞 테두리), `hammer-swing.webp`, `hammer-cursor.png`는 그 그림을 잘라 만든 것이다. 두더지 그림을 바꾸면 `js/board.js`의 SIGN(팻말 위치)도 함께 맞춘다.

## 실행

ES 모듈을 쓰므로 `index.html`을 더블클릭(file://)하면 열리지 않는다. GitHub Pages 같은 웹 호스팅에 올리거나, 로컬에서는 `npx serve .` 등으로 띄워서 연다.

## 디자인 기록

- `PRODUCT.md`: 누가, 어디서, 무엇을 위해 쓰는지
- `DESIGN.md`: 농장 디자인의 색, 글꼴, 부품 규칙(새 화면을 만들 때 참고)
- `.impeccable/`: 디자인 도구용 기록
