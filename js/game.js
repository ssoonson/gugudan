// 게임 진행: 한 판 시작·끝, 문제 내기, 두더지 라운드, 정답·오답 처리, 점수와 콤보
import { cfg, closeSetup } from './setup-screen.js';
import { shuffle, pickQuestion, distractors } from './questions.js';
import * as board from './board.js';
import * as hud from './hud.js';
import { createEnergy, GAIN, PENALTY } from './energy.js';
import { levelFor, renderLevel, showLevelUp, LEVEL_BONUS } from './level.js';
import { sound } from './sound.js';
import { showResult, hideResult } from './result.js';

// 빠르기별 두더지 수와 머무는 시간
const MOLES = { slow: { n: 2, stay: 4200 }, mid: { n: 3, stay: 3000 }, fast: { n: 4, stay: 2000 } };
const POINTS = 10;      // 정답 1개 점수
const READY_MS = 900;   // "준비!" 뒤 시작까지
const NEXT_MS = 800;    // 정답 뒤 다음 문제까지
const LEVELUP_MS = 1800; // 레벨 업 축하 동안 쉬는 시간(에너지도 멈춤)
const RETRY_MS = 450;   // 놓친 뒤 다시 나오기까지

let st = null;          // 한 판의 상태
let game = 0;           // 판 번호: 지난 판의 예약 동작을 무시하는 데 쓴다
let roundT = null;
const energy = createEnergy({ onEmpty: () => endGame() });

export function initGame() {
  board.initBoard(onTap);
}

export function startGame() {
  if (!cfg.dans.length) return;
  sound.unlock();
  const g = ++game;
  st = { run: true, lock: true, q: null, score: 0, solved: 0, streak: 0, maxCombo: 0, comboPts: 0, level: 1, wrongs: {} };
  hud.setScore(0);
  hud.setCombo(0);
  renderLevel(1, 0);
  clearTimeout(roundT);
  board.hideAll();
  board.clearMarks();
  closeSetup();
  hideResult();
  hud.setPlaying(true);
  hud.setQuestion('준비!');
  sound.say('준비');
  energy.reset();
  setTimeout(() => {
    if (st.run && g === game) { energy.start(cfg.speed); nextQuestion(); }
  }, READY_MS);
}

function nextQuestion() {
  st.q = pickQuestion(cfg.dans, st.q);
  hud.setQuestion(`${st.q.a} × ${st.q.b} = ?`);
  sound.say(`${st.q.a} 곱하기 ${st.q.b}`);
  round();
}

function round() {
  if (!st.run) return;
  board.clearMarks();
  const m = MOLES[cfg.speed] ?? MOLES.mid;
  board.showMoles(shuffle([st.q.ans, ...distractors(st.q.a, st.q.b, m.n - 1)]));
  st.lock = false;
  // 아무도 못 누르면 콤보가 끊기고, 같은 문제가 다른 구멍에서 다시 나온다
  roundT = setTimeout(() => {
    board.hideAll();
    st.streak = 0;
    hud.setCombo(0);
    hud.setHot(false);
    roundT = setTimeout(round, RETRY_MS);
  }, m.stay);
}

function onTap(h, value) {
  if (!st || !st.run || st.lock) return;
  const g = game;
  if (value === st.q.ans) {
    st.lock = true;
    clearTimeout(roundT);
    board.markHit(h);
    st.solved++;
    st.streak++;
    st.maxCombo = Math.max(st.maxCombo, st.streak);
    const bonus = st.streak >= 2 ? st.streak : 0; // 2연속 +2, 3연속 +3 …
    st.comboPts += bonus;
    st.score += POINTS + bonus;
    hud.setScore(st.score);
    hud.setCombo(st.streak);
    hud.setHot(st.streak >= 5);
    sound.good();
    board.floatText(h, `+${POINTS}`);
    if (bonus) {
      board.floatText(h, `콤보 +${bonus}`, 'cb');
      hud.toast(`${st.streak} 콤보!`);
      hud.popCombo();
    }
    energy.add(GAIN);
    const level = levelFor(st.score);
    const up = level > st.level;
    if (up) {
      st.level = level;
      energy.setLevel(level);
      energy.add(LEVEL_BONUS);
      energy.pause();
      showLevelUp(level);
      sound.levelUp();
    }
    renderLevel(st.level, st.score);
    setTimeout(() => board.hideOthers(h), 120);
    setTimeout(() => board.hideOne(h), 420);
    setTimeout(() => {
      if (!st.run || g !== game) return;
      if (up) energy.resume();
      nextQuestion();
    }, up ? LEVELUP_MS : NEXT_MS);
  } else {
    st.streak = 0;
    hud.setCombo(0);
    hud.setHot(false);
    sound.bad();
    st.wrongs[`${st.q.a} × ${st.q.b}`] = st.q.ans;
    board.markWrong(h);
    setTimeout(() => { if (g === game) board.hideOne(h); }, 380);
    board.hint(st.q.ans);
    energy.add(-PENALTY); // 0이 되면 여기서 endGame이 불린다
  }
}

export function endGame() {
  if (!st || !st.run) return;
  st.run = false;
  game++;
  energy.stop();
  clearTimeout(roundT);
  board.hideAll();
  hud.setPlaying(false);
  sound.hush();
  sound.fanfare();
  hud.setHot(false);
  showResult({ ...st, elapsed: energy.elapsed });
  board.peek();
}
