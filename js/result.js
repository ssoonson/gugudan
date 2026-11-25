// 결과 화면: 점수, 별, 칭찬 문구, 요약, 최고 점수, 다시 볼 문제
import { getBest, setBest } from './store.js';
import { keyOf } from './setup-screen.js';
import { stageIcon, STAGE_NAMES } from './level.js';

const $ = (id) => document.getElementById(id);
// 도달한 레벨로 별을 준다: 레벨 2 → 1개, 3 → 2개, 4·5 → 3개
const STARS_BY_LEVEL = [0, 1, 2, 3, 3];
const PRAISE = ['조금만 더 해 볼까요?', '잘했어요!', '아주 잘했어요!', '정말 멋져요!', '두더지 박사님!'];

const star = (on) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z" fill="${on ? 'url(#gold)' : 'none'}" stroke="${on ? '#c98a00' : '#b9ad8c'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

const timeText = (ms) => {
  const s = Math.round(ms / 1000);
  return (s >= 60 ? Math.floor(s / 60) + '분 ' : '') + (s % 60) + '초';
};

export function initResult({ onAgain, onChange }) {
  $('again').addEventListener('click', onAgain);
  $('change').addEventListener('click', () => { hideResult(); onChange(); });
}

export function showResult({ score, solved, maxCombo, comboPts, elapsed, wrongs, level }) {
  const stars = STARS_BY_LEVEL[level - 1];
  $('rLevel').innerHTML = `${stageIcon(level)}<span>레벨 ${level} · ${STAGE_NAMES[level - 1]}</span>`;
  $('rScore').innerHTML = `${score}<small>점</small>`;
  $('rStars').innerHTML = [0, 1, 2].map((i) => star(i < stars)).join('');
  $('rMsg').textContent = PRAISE[level - 1];
  $('rSum').innerHTML =
    `<div>맞힌 문제<b>${solved}개</b></div><div>최고 콤보<b>${maxCombo}</b></div>` +
    `<div>콤보 포인트<b>${comboPts}</b></div><div>버틴 시간<b>${timeText(elapsed)}</b></div>`;

  const key = keyOf();
  const prev = getBest(key);
  if (score > prev) setBest(key, score);
  $('rBest').textContent = score > prev && prev > 0
    ? `새 기록이에요! (전에는 ${prev}점)`
    : `이 설정의 최고 점수: ${Math.max(score, prev)}점`;

  const list = Object.entries(wrongs);
  $('rWrong').innerHTML = list.length
    ? list.map(([q, ans]) => `<li>${q} = ${ans}</li>`).join('')
    : '<li>틀린 문제가 없어요!</li>';
  $('result').classList.add('on');
}

export function hideResult() {
  $('result').classList.remove('on');
}
