// 에너지: 시간이 지나면 줄고, 정답이면 차고, 오답이면 깎인다. 0이 되면 onEmpty
export const GAIN = 10;     // 정답 1개에 차는 에너지(%p)
export const PENALTY = 10;  // 오답 1개에 깎이는 에너지(%p)

// 레벨별로 1초에 줄어드는 에너지(%p, '보통' 빠르기 기준).
// 보통 아이가 3초에 한 문제를 맞히면 레벨 1~3은 조금씩 차오르고, 4부터는 조금씩 줄어든다.
const DRAIN_BY_LEVEL = [2.0, 2.6, 3.2, 3.9, 4.6];
const SPEED_MUL = { slow: 0.8, mid: 1, fast: 1.2 };
// 레벨 5에서는 더 오를 레벨이 없으니, 40초마다 감소 속도가 레벨 5 처음만큼씩 더해져 언젠가 끝난다
const MAX_LEVEL_CREEP_MS = 40000;
const TICK_MS = 100;
const MAX_STEP_MS = 250; // 탭을 잠깐 떠났다 와도 한꺼번에 깎이지 않게

export function createEnergy({ onEmpty }) {
  const box = document.getElementById('energy');
  const bar = document.getElementById('bar');
  const label = document.getElementById('sec');
  const meter = document.getElementById('meter');
  let value = 100, elapsed = 0, atMax = 0, last = 0, timer = null, flashT = null;
  let speed = 'mid', level = 1, paused = false;

  function draw(flash) {
    bar.style.width = value + '%';
    label.textContent = Math.ceil(value) + '%';
    meter.setAttribute('aria-valuenow', Math.round(value));
    box.classList.toggle('mid', value < 50 && value >= 25);
    box.classList.toggle('low', value < 25);
    if (flash) {
      box.classList.remove('gain', 'loss');
      void box.offsetWidth;
      box.classList.add(flash);
      clearTimeout(flashT);
      flashT = setTimeout(() => box.classList.remove('gain', 'loss'), 400);
    }
  }

  function set(v, flash) {
    value = Math.max(0, Math.min(100, v));
    draw(flash);
    if (value <= 0 && timer !== null) { stop(); onEmpty(); }
  }

  function rate() {
    const base = DRAIN_BY_LEVEL[level - 1] * (SPEED_MUL[speed] ?? 1);
    return level >= DRAIN_BY_LEVEL.length ? base * (1 + atMax / MAX_LEVEL_CREEP_MS) : base;
  }

  function tick() {
    const now = performance.now();
    const dt = Math.min(now - last, MAX_STEP_MS);
    last = now;
    if (paused || document.hidden) return;
    elapsed += dt;
    if (level >= DRAIN_BY_LEVEL.length) atMax += dt;
    set(value - rate() * dt / 1000);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  return {
    reset() { stop(); elapsed = 0; atMax = 0; level = 1; paused = false; set(100); },
    start(s) {
      speed = s;
      last = performance.now();
      stop();
      timer = setInterval(tick, TICK_MS);
    },
    stop,
    setLevel(l) { level = l; },
    pause() { paused = true; },
    resume() { paused = false; last = performance.now(); },
    add(delta) { set(value + delta, delta > 0 ? 'gain' : 'loss'); },
    get value() { return value; },
    get elapsed() { return elapsed; },
  };
}
