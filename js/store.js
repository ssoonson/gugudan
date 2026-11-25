// 브라우저 저장소(localStorage) 읽기·쓰기. 저장이 막힌 기기에서도 게임은 그대로 돌아간다.
const PREFIX = 'mole99-';

export const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(PREFIX + key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch (e) { /* 저장 실패는 무시 */ }
  },
};

// 설정 조합별 최고 점수
export function getBest(key) {
  return store.get('best3', {})[key] || 0;
}

export function setBest(key, score) {
  const all = store.get('best3', {});
  all[key] = score;
  store.set('best3', all);
}
