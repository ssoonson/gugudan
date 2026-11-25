// 상단 정보: 점수, 콤보, 문제판, 알림
const $ = (id) => document.getElementById(id);

export const setScore = (n) => { $('score').textContent = n; };

export function setCombo(n) {
  $('comboN').textContent = n;
  $('combo').classList.toggle('on', n >= 2);
}

export function popCombo() {
  const c = $('combo');
  c.classList.add('pop');
  setTimeout(() => c.classList.remove('pop'), 200);
}

// 문제판 글자 (알림 말풍선은 그대로 둔다)
export const setQuestion = (text) => { $('q').firstChild.textContent = text; };

let toastT = null;
export function toast(text) {
  const t = $('toast');
  t.textContent = text;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 1100);
}

// 게임 중에만 '그만' 버튼이 보인다
export const setPlaying = (on) => $('stage').classList.toggle('playing', on);

// 5콤보부터 콤보 알약이 금빛으로 달아오른다
export const setHot = (on) => $('combo').classList.toggle('hot', on);
