// 곱셈 문제와 헷갈리는 오답 만들기

export function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// 고른 단에서 문제를 하나 뽑는다. 바로 앞 문제와 같은 문제는 피한다.
export function pickQuestion(dans, prev) {
  let a, b, tries = 0;
  do {
    a = dans[Math.floor(Math.random() * dans.length)];
    b = 1 + Math.floor(Math.random() * 9);
  } while (prev && a === prev.a && b === prev.b && ++tries < 20);
  return { a, b, ans: a * b };
}

// 오답 k개: 이웃 곱(a×(b±1), (a±1)×b)을 먼저, 모자라면 정답 근처 수로 채운다
export function distractors(a, b, k) {
  const ans = a * b;
  const near = shuffle([a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b]);
  const far = shuffle([ans + 1, ans - 1, a + b, ans + a, ans - a, ans + 2]);
  const out = [];
  for (const n of near.concat(far)) {
    if (n > 0 && n !== ans && !out.includes(n)) out.push(n);
    if (out.length === k) break;
  }
  return out;
}
