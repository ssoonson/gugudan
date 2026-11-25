---
name: 곱셈구구 두더지 잡기
description: 농장 마당에서 모자 쓴 두더지를 망치로 콩! 2학년 곱셈구구 연습 게임
colors:
  sky: "#4fb2ef"
  grass: "#7cc84a"
  grass-deep: "#3f8a24"
  wood: "#d08a46"
  wood-light: "#eab06b"
  wood-deep: "#9a5a26"
  bark: "#6a3a18"
  bark-deep: "#4e2a10"
  cream: "#fff6dc"
  cream-deep: "#f2deb0"
  dirt: "#6e4426"
  berry: "#d61f4f"
  berry-deep: "#9e1235"
  gold: "#ffd23a"
  gold-deep: "#d99a00"
  leaf: "#58b83a"
  leaf-deep: "#2f7a1c"
  ink: "#4a2a12"
  ink-soft: "#7a5434"
  wood-top: "#e7a35c"
  wood-bottom: "#b66d2d"
  fence-top: "#eaa95f"
  pill-top: "#7d4a22"
  pill-bottom: "#5c3214"
  field-edge: "#5a3417"
  leaf-top: "#74cf45"
  leaf-bottom: "#45a52a"
  energy-top: "#8fe35a"
  energy-bottom: "#4fb52c"
  energy-low-top: "#ff8a6a"
  energy-low-bottom: "#e5332a"
  sprout: "#6cbf3d"
  petal: "#ff8fb8"
  amber: "#ffb400"
  sky-morning: "#7fcdf6"
  sky-noon: "#4aa8ec"
  sky-sunset: "#6f6fc9"
  sunset-glow: "#ffb36b"
  sun-noon: "#ffef80"
  sun-sunset: "#ff8a3d"
typography:
  question:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "clamp(40px, 8.4vw, 88px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  score-big:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "clamp(68px, 18vw, 96px)"
    fontWeight: 400
    lineHeight: 1
  hud-value:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.45
  level-up:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "clamp(46px, 9vw, 72px)"
    fontWeight: 400
    lineHeight: 1
  setup-title:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "clamp(30px, 7vw, 42px)"
    fontWeight: 400
    lineHeight: 1.05
  sub-28:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "28px"
  sub-26:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "26px"
  sub-24:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "24px"
  ui-22:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "22px"
  ui-20:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "20px"
  ui-18:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "18px"
  label:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.3
  note:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "15px"
  small:
    fontFamily: "Jua, system-ui, sans-serif"
    fontSize: "14px"
rounded:
  pebble: "5px"
  post: "10px"
  sm: "14px"
  md: "16px"
  lg: "24px"
  inner: "26px"
  xl: "32px"
  sign: "36px"
  pill: "99px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.leaf}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    height: "60px"
    padding: "0 20px"
  button-secondary:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.bark}"
    rounded: "{rounded.md}"
    height: "48px"
    padding: "0 20px"
  corner-button:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.bark}"
    rounded: "{rounded.md}"
    size: "54px"
  chip:
    backgroundColor: "#ffffff"
    textColor: "{colors.bark}"
    rounded: "{rounded.md}"
    height: "50px"
  chip-selected:
    backgroundColor: "{colors.leaf}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
  hud-pill:
    backgroundColor: "{colors.bark}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    height: "54px"
  question-sign:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.berry}"
    rounded: "{rounded.sign}"
  mole-sign:
    backgroundColor: "#fff4d2"
    textColor: "{colors.ink}"
---

# Design System: 곱셈구구 두더지 잡기

## Overview

화면 전체가 맑은 날의 농장 마당이다. 하늘·언덕·흰 울타리·헛간·풍차가 화면 끝까지 깔리고, 그 위에 나무 간판 문제판, 나무 테두리 정보 알약, 통나무 울타리 친 흙밭이 놓인다. 흙밭의 조약돌 구멍에서 모자 쓴 두더지가 크림색 팻말을 들고 올라오면, 아이는 망치로 정답 두더지를 친다.

교실 낮 시간(전자칠판, 태블릿)에 쓰므로 밝은 화면 하나만 둔다. 모든 부품은 이 농장의 재료(나무, 흙, 크림 간판, 풀잎)로 만들고, 평면 카드나 회색 UI는 쓰지 않는다. 사용자가 준 농장 두더지 게임 그림이 이 세계의 기준이다. 배경·흙밭·구멍·두더지·간판·아이콘은 Canva AI로 같은 화풍의 그림을 만들어 img/에 두고, 숫자와 글자만 코드로 얹는다. 흙밭은 울타리 그림을 border-image 9조각으로 써서 화면 비율이 바뀌어도 기둥이 찌그러지지 않게 하고, 안쪽 흙은 무늬를 반복한다.

## Colors

### Primary
- **Berry** `#d61f4f`: 문제 숫자, 맞힌 팻말 숫자, 결과 점수. 화면에서 가장 먼저 읽혀야 하는 숫자에만 쓴다.

### Secondary
- **Leaf** `#58b83a` / deep `#2f7a1c`: 시작·다시 하기 버튼, 선택된 칩, 에너지 가득.
- **Gold** `#ffd23a`: 별, 맞힘 반짝임, +10 글자, 콤보 켜짐 테두리.

### Neutral
- **Wood** `#d08a46`, light `#eab06b`, deep `#9a5a26`: 간판·울타리·카드 테두리.
- **Bark** `#6a3a18`: 알약 바탕, 모든 나무의 윤곽선, 제목 글자.
- **Cream** `#fff6dc`: 간판 안쪽, 버튼, 알약 글자.
- **Dirt** `#6e4426`: 흙밭.
- **Ink** `#4a2a12`: 본문과 팻말 숫자. 회색 글자는 쓰지 않는다.

### Named Rules
- **빨강은 숫자에만.** Berry는 곱셈 문제와 정답 숫자, 점수에만 쓴다.
- **윤곽선은 나무껍질 색.** 나무·크림 부품의 테두리는 검정이 아니라 Bark.

## Typography

Jua 한 가지로 모든 글자를 쓴다. 둥글고 굵어서 2학년이 읽기 쉽고 간판 글씨처럼 보인다. 숫자는 `tabular-nums`로 자리가 흔들리지 않게 한다.

### Hierarchy
- **Question** clamp(40–88px), Berry, 간판 가운데.
- **Score big** clamp(68–96px), 결과 카드.
- **HUD value** 30px(폰 26px), 흰색.
- **Title** 30px, 카드 제목.
- **Body** 17px, **Label** 16px.
- 팻말 숫자는 구멍 너비의 17cqw로 자동 조절.

## Layout

세로 한 줄: 오른쪽 위 버튼(그만·소리·전체 화면) → 나무 간판 → 정보 알약 3개 → 울타리 흙밭. 흙밭 너비는 `min(100%, 1000px, (100svh − 300px) × 1.2)`로 한 화면에 들어오게 맞춘다. 구멍은 3×3, 4:3 비율, 열 간격 4cqw, 행 간격 3cqw. 세로 화면(가로세로비 4/5 이하)에서는 행 간격을 15cqw로 넓힌다. 640px 이하에서는 간판 옆 빛줄기를 숨기고 에너지 알약이 한 줄을 차지한다.

## Elevation & Depth

종이처럼 평평하지 않고 장난감처럼 도톰하다. 나무 부품은 위쪽 밝은 안쪽 선(inset 흰색)과 아래쪽 어두운 안쪽 선으로 두께를 내고, 바깥에 부드러운 그림자 `0 8px 18px rgba(46,62,14,.28)`를 둔다. 누르는 버튼은 아래쪽 나무색 입술(0 4–5px 0)과 부드러운 그림자를 함께 쓰고, 누르면 3px 내려간다.

## Shapes

모서리는 모두 둥글다: 버튼·칩 16px, 흙밭 16px, 울타리 24px, 카드 32px, 간판 36px, 알약은 완전한 원형 끝. 구멍은 조약돌을 이은 타원, 울타리 기둥은 나이테가 보이는 통나무에 밧줄을 감는다.

## Components

### Buttons
- **주 버튼(초록):** 시작!, 한 번 더!. 초록 그라데이션, 흰 글자, 진한 초록 입술.
- **보조 버튼(크림):** 단 바꾸기. 크림 바탕, 나무 테두리.
- **모서리 버튼:** 54px 정사각형 크림 버튼에 Bark 아이콘. 소리 버튼은 끄면 X로 바뀐다. 전체 화면을 못 쓰는 곳에서는 숨는다.

### Chips
흰 바탕에 나무 테두리, 선택되면 주 버튼과 같은 초록.

### Cards / Containers
설정·결과 카드는 나무 테두리(12px)를 두른 크림 간판이다. 화면을 덮을 때는 풀빛 반투명 막을 깐다.

### HUD Pills
진한 나무색 알약 왼쪽에 큰 동그란 아이콘이 걸쳐 있다. 순서는 레벨(자라는 식물), 에너지(번개), 점수(별), 콤보(망치). 에너지 막대는 초록 → 50% 아래 노랑 → 25% 아래 빨강 깜박임. 콤보가 5 이상이면 콤보 알약이 금빛으로 달아오른다. 좁은 화면에서는 에너지가 한 줄을 차지하고, 나머지 셋은 글자 없이 아이콘과 숫자만 한 줄에 놓인다.

### Level (signature)
레벨은 농작물이 자라는 5단계다: 새싹 → 떡잎 → 꽃봉오리 → 꽃 → 해바라기. 크림 동그라미 안에 식물을 그린 아이콘을 레벨 알약, 레벨 업 간판, 결과 메달에 같은 모양으로 쓴다. 레벨 알약 아래 얇은 막대는 다음 레벨까지의 거리(금색), 레벨 5에서는 초록·금·분홍 무지개로 가득 찬다. 레벨 업 때는 나무 테두리 크림 간판이 튀어나오고 잎사귀·꽃잎이 터지며, 1.8초 동안 게임과 에너지가 멈춘다.

### Day Sky (signature)
레벨이 하루의 시간이다. body[data-level]이 바뀌면 하늘 그라데이션, 해의 위치·색, 노을 덧칠이 1.8~2.2초에 걸쳐 바뀐다: 1 아침(옅은 하늘, 낮은 해) → 3 한낮(맑은 파랑, 높은 해) → 5 노을(보라·주황 하늘, 지는 주황 해). 에너지가 빨리 줄어드는 것을 '해가 진다'로 보여 준다.

### Mole (signature)
구멍마다 다른 친구: 밀짚모자+고글, 파란 모자, 초록 모자+안경, 빨간 띠 밀짚모자, 꽃. 팻말 숫자는 HTML 글자라 선명하다. 맞히면 웃는 눈과 벌린 입, 금빛 반짝임, 빨간 숫자, 망치가 내려친다. 틀리면 찡그린 눈으로 흔들고 정답 팻말이 노랗게 빛난다.

## Do's and Don'ts

### Named Rules
- **레벨은 자라고, 하루는 흐른다.** 레벨 표현은 식물 성장과 하늘 시간 두 가지로만 한다. 숫자 배지나 왕관 같은 다른 상징을 섞지 않는다.
- **그림자 색은 그림의 일부.** 나무·흙·식물의 밝은 면/어두운 면 색(wood-top/bottom 등)은 일러스트 음영으로 쓰며, 글자 색으로 쓰지 않는다.

### Do:
- 새 화면도 농장 재료(나무, 흙, 크림, 풀잎)로 만든다.
- 숫자는 크게, Berry로, 고정폭 숫자로.
- 새 아이콘은 직접 그린 SVG로, 기존 아이콘처럼 굵은 윤곽선과 밝은 채색으로.

### Don't:
- 회색 글자, 평면 흰 카드, 얇은 선 UI를 쓰지 않는다.
- 이모지나 유니코드 기호를 아이콘 대신 쓰지 않는다.
- Berry를 장식에 쓰지 않는다.
