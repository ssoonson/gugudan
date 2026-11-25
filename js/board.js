// 게임판: 구멍 9개와 두더지 그림 올리기·내리기, 맞힘·틀림 효과, 망치
// 그림은 Canva로 만든 이미지(img/)를 쓴다.
import { shuffle } from './questions.js';

// 두더지 그림마다 팻말(숫자를 얹을 자리)의 위치. 그림 크기에 대한 비율(왼쪽, 위, 너비, 높이)
const SIGN = {
  'mole-straw': [0.098, 0.654, 0.815, 0.322],
  'mole-straw-happy': [0.138, 0.641, 0.717, 0.253],
  'mole-blue': [0.147, 0.688, 0.751, 0.254],
  'mole-blue-happy': [0.12, 0.662, 0.76, 0.249],
  'mole-green': [0.134, 0.66, 0.733, 0.26],
  'mole-green-happy': [0.138, 0.656, 0.724, 0.208],
  'mole-redband': [0.136, 0.705, 0.731, 0.229],
  'mole-redband-happy': [0.12, 0.702, 0.748, 0.233],
};
// 구멍마다 정해진 두더지 친구
const CHARS = ['straw', 'green', 'blue', 'redband', 'straw', 'blue', 'green', 'redband', 'blue'];

// 미리 불러 두어 맞힐 때 표정이 바로 바뀌게
Object.keys(SIGN).forEach((k) => { const i = new Image(); i.src = `img/${k}.webp`; });

const BURST = `<div class="burst" aria-hidden="true"><svg viewBox="0 0 200 160" preserveAspectRatio="none"><ellipse cx="100" cy="86" rx="86" ry="72" fill="url(#glowg)"/><g stroke="#ffd21f" stroke-width="8" stroke-linecap="round"><path d="M22 52 L2 40"/><path d="M38 20 L24 2"/><path d="M178 52 L198 40"/><path d="M162 20 L176 2"/><path d="M16 92 L-6 96"/><path d="M184 92 L206 96"/></g></svg></div>`;

let holes = [];
const moleOf = (h) => h.querySelector('.mole');

// 그림과 팻말 위치를 바꾼다(평소 ↔ 웃는 얼굴)
function setFace(h, happy) {
  const key = `mole-${h.dataset.char}${happy ? '-happy' : ''}`;
  const [x, y, w, hh] = SIGN[key];
  const m = moleOf(h);
  m.querySelector('img').src = `img/${key}.webp`;
  m.style.setProperty('--sx', x * 100 + '%');
  m.style.setProperty('--sy', y * 100 + '%');
  m.style.setProperty('--sw', w * 100 + '%');
  m.style.setProperty('--sh', hh * 100 + '%');
  m.style.setProperty('--sink', (1 - (y + hh)) * 100 + '%'); // 팻말 아래쪽이 구멍 가운데에 오게
}

// 게임판을 그리고, 올라온 두더지를 누르면 onTap(구멍, 팻말 숫자)을 부른다
export function initBoard(onTap) {
  const board = document.getElementById('board');
  board.innerHTML = CHARS.map((c) =>
    `<div class="hole" data-char="${c}"><img class="hole-back" src="img/hole.webp" alt="">${BURST}<div class="win"><button class="mole" type="button" tabindex="-1"><img src="img/mole-${c}.webp" alt="" draggable="false"><span class="num"></span></button></div><img class="hole-front" src="img/hole-front.webp" alt=""><span class="dust" aria-hidden="true"><i></i><i></i><i></i><i></i></span><img class="hammer" src="img/hammer-swing.webp" alt=""></div>`
  ).join('');
  holes = [...board.children];
  holes.forEach((h) => setFace(h, false));
  board.addEventListener('click', (e) => {
    const m = e.target.closest('.mole');
    if (!m) return;
    const h = m.closest('.hole');
    if (!h.classList.contains('up') || h.classList.contains('no')) return;
    onTap(h, +h.dataset.v);
  });
}

// 숫자들을 무작위 구멍에 하나씩 올린다
export function showMoles(nums) {
  const idx = shuffle([...Array(9).keys()]).slice(0, nums.length);
  idx.forEach((i, j) => {
    const h = holes[i];
    setFace(h, false);
    h.dataset.v = nums[j];
    h.querySelector('.num').textContent = nums[j];
    moleOf(h).setAttribute('aria-label', '답 ' + nums[j]);
    moleOf(h).tabIndex = 0;
    h.classList.add('up');
  });
}

export function hideOne(h) {
  h.classList.remove('up');
  moleOf(h).tabIndex = -1;
}
export const hideAll = () => holes.forEach(hideOne);
export const hideOthers = (keep) => holes.forEach((h) => { if (h !== keep) hideOne(h); });
export const clearMarks = () => holes.forEach((h) => h.classList.remove('hit', 'no', 'hint'));

export function markHit(h) { setFace(h, true); h.classList.add('hit'); }
export const markWrong = (h) => h.classList.add('no');

// 틀렸을 때 정답 두더지 팻말을 노랗게
export function hint(ans) {
  holes.find((h) => h.classList.contains('up') && +h.dataset.v === ans)?.classList.add('hint');
}

// 두더지 위로 떠오르는 글자(+10, 콤보 +3)
export function floatText(h, text, cls = '') {
  const s = document.createElement('span');
  s.className = 'plus' + (cls ? ' ' + cls : '');
  s.textContent = text;
  h.appendChild(s);
  setTimeout(() => s.remove(), 950);
}

// 게임 밖일 때 가운데 두더지가 "?"를 들고 기다린다
export function peek() {
  const h = holes[4];
  setFace(h, false);
  h.querySelector('.num').textContent = '?';
  h.classList.add('up');
}
