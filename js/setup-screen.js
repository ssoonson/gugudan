// 설정 화면: 연습할 단, 두더지 빠르기, 소리 켜기·끄기
import { store, getBest } from './store.js';

const $ = (s) => document.querySelector(s);
const ALL_DANS = [2, 3, 4, 5, 6, 7, 8, 9];
const SPEED_LABELS = { slow: '느긋하게', mid: '보통', fast: '빠르게' };

// 현재 설정. 마지막에 고른 값을 불러온다.
export const cfg = Object.assign(
  { dans: [...ALL_DANS], speed: 'mid', sound: true, read: true },
  store.get('cfg', {})
);
if (!(cfg.speed in SPEED_LABELS)) cfg.speed = 'mid';
delete cfg.secs; // 예전 버전 설정 정리
delete cfg.penalty;

// 최고 점수를 따로 모으는 설정 조합 이름
export const keyOf = () => [...cfg.dans].sort().join('') + '-' + cfg.speed + '-lv';

const chip = (attr, value, label, pressed) =>
  `<button class="chip" type="button" data-${attr}="${value}" aria-pressed="${pressed}">${label}</button>`;

function render() {
  $('#dans').innerHTML =
    ALL_DANS.map((d) => chip('d', d, `${d}단`, cfg.dans.includes(d))).join('') +
    chip('d', 'all', '모두', cfg.dans.length === ALL_DANS.length);
  $('#speeds').innerHTML = Object.entries(SPEED_LABELS)
    .map(([k, label]) => chip('s', k, label, cfg.speed === k)).join('');
  $('#snd').setAttribute('aria-pressed', cfg.sound);
  $('#rd').setAttribute('aria-pressed', cfg.read);
  $('#go').disabled = !cfg.dans.length;
  $('#soundBtn').setAttribute('aria-pressed', cfg.sound || cfg.read);

  const best = getBest(keyOf());
  $('#bestNote').textContent = !cfg.dans.length
    ? '연습할 단을 하나 이상 골라 주세요.'
    : best
      ? `이 설정의 최고 점수: ${best}점`
      : '정답을 맞히면 에너지가 차고, 틀리면 10%씩 줄어요. 에너지가 다 닳으면 끝나요.';
  store.set('cfg', cfg);
}

export function initSetupScreen({ onStart }) {
  $('#dans').addEventListener('click', (e) => {
    const b = e.target.closest('[data-d]');
    if (!b) return;
    const d = b.dataset.d;
    if (d === 'all') cfg.dans = cfg.dans.length === ALL_DANS.length ? [] : [...ALL_DANS];
    else {
      const n = +d;
      cfg.dans = cfg.dans.includes(n) ? cfg.dans.filter((x) => x !== n) : [...cfg.dans, n].sort((a, b) => a - b);
    }
    render();
  });
  $('#speeds').addEventListener('click', (e) => {
    const b = e.target.closest('[data-s]');
    if (b) { cfg.speed = b.dataset.s; render(); }
  });
  $('#snd').addEventListener('click', () => { cfg.sound = !cfg.sound; render(); });
  $('#rd').addEventListener('click', () => { cfg.read = !cfg.read; render(); });
  $('#go').addEventListener('click', onStart);
  render();
}

// 오른쪽 위 소리 버튼: 효과음과 읽어 주기를 한꺼번에 켜고 끈다
export function toggleAllSound() {
  const on = !(cfg.sound || cfg.read);
  cfg.sound = on;
  cfg.read = on;
  render();
  return on;
}

export function openSetup() {
  render();
  $('#setup').classList.add('on');
}

export function closeSetup() {
  $('#setup').classList.remove('on');
}
