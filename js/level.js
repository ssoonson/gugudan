// 레벨: 점수에 따라 새싹에서 해바라기까지 5단계로 자란다.
// 레벨이 오르면 하루가 흘러 하늘이 아침에서 노을로 바뀌고(배경), 에너지는 더 빨리 준다(energy.js).
const $ = (id) => document.getElementById(id);

export const MAX_LEVEL = 5;
export const LEVEL_BONUS = 20; // 레벨이 오를 때 채워 주는 에너지(%p)

// 각 레벨이 시작되는 점수.
// 정답 1개는 10점 + 콤보 포인트라서 보통 한 문제에 12~15점 정도 쌓인다.
// 레벨 2는 정답 3개쯤(빨리 한 번 칭찬), 3은 8개쯤, 4는 15개쯤, 5는 25개쯤에서 열린다.
const START = [0, 30, 100, 200, 350];

export const STAGE_NAMES = ['새싹', '떡잎', '꽃봉오리', '꽃', '해바라기'];

// 단계별 식물 그림(Canva로 만든 img/stage-1~5)
export const stageIcon = (level) => `<img src="img/stage-${level}.webp" alt="">`;

export function levelFor(score) {
  let level = 1;
  for (let i = 1; i < START.length; i++) if (score >= START[i]) level = i + 1;
  return level;
}

// 다음 레벨까지 얼마나 왔는지 0~1
function progress(score, level) {
  if (level >= MAX_LEVEL) return 1;
  return (score - START[level - 1]) / (START[level] - START[level - 1]);
}

// 상단 레벨 알약과 하늘(배경)을 지금 레벨에 맞춘다
export function renderLevel(level, score) {
  $('levelN').textContent = level;
  $('levelIcon').innerHTML = stageIcon(level);
  const p = Math.round(progress(score, level) * 100);
  $('levelBar').style.width = p + '%';
  $('levelMeter').setAttribute('aria-valuenow', p);
  $('levelPill').classList.toggle('max', level >= MAX_LEVEL);
  document.body.dataset.level = level;
}

// 레벨 업 축하: 간판, 꽃잎·잎사귀 터지기, 화면 읽기 안내
let luT = null;
export function showLevelUp(level) {
  const box = $('levelup');
  $('luIcon').innerHTML = stageIcon(level);
  $('luSub').textContent = `레벨 ${level} · ${STAGE_NAMES[level - 1]}`;
  $('announce').textContent = `레벨 ${level}, ${STAGE_NAMES[level - 1]}로 자랐어요! 에너지 ${LEVEL_BONUS} 충전`;
  const colors = ['#6cbf3d', '#ffd23a', '#ff8fb8', '#9be07a', '#ffc41f', '#ff6f91'];
  $('confetti').innerHTML = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const d = 140 + Math.random() * 160;
    return `<i style="--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d * 0.7 - 40}px;--r:${Math.round(Math.random() * 540 - 270)}deg;--c:${colors[i % colors.length]};--s:${0.7 + Math.random() * 0.6}"></i>`;
  }).join('');
  box.classList.remove('on');
  void box.offsetWidth; // 연속 레벨 업에도 애니메이션이 다시 돌게
  box.classList.add('on');
  clearTimeout(luT);
  luT = setTimeout(() => box.classList.remove('on'), 1700);
}
