// 효과음(Web Audio 합성음)과 문제 읽어 주기(음성 합성)
import { cfg } from './setup-screen.js';

let ac = null;

function tone(freq, dur, type = 'sine', vol = 0.16, when = 0) {
  if (!cfg.sound || !ac) return;
  try {
    const o = ac.createOscillator();
    const g = ac.createGain();
    const t = ac.currentTime + when;
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  } catch (e) { /* 소리가 안 나도 게임은 계속 */ }
}

export const sound = {
  // 브라우저 자동재생 규칙 때문에 시작 버튼을 누를 때 켠다
  unlock() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
    } catch (e) { ac = null; }
  },
  good() { tone(660, 0.12); tone(990, 0.2, 'sine', 0.16, 0.09); },
  bad() { tone(200, 0.28, 'triangle', 0.2); },
  levelUp() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.18, 'triangle', 0.14, i * 0.08)); tone(1568, 0.4, 'sine', 0.1, 0.45); },
  fanfare() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'sine', 0.15, i * 0.12)); },
  say(text) {
    if (!cfg.read) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR';
      u.rate = 0.95;
      speechSynthesis.speak(u);
    } catch (e) { /* 음성 미지원 기기 */ }
  },
  hush() {
    try { speechSynthesis.cancel(); } catch (e) { /* 무시 */ }
  },
};
