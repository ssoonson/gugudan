// 오른쪽 위 버튼: 그만, 소리 켜기·끄기, 전체 화면
import { toggleAllSound } from './setup-screen.js';
import { sound } from './sound.js';

export function initControls({ onStop }) {
  document.getElementById('stop').addEventListener('click', onStop);

  document.getElementById('soundBtn').addEventListener('click', () => {
    if (!toggleAllSound()) sound.hush();
  });

  // 전체 화면을 쓸 수 없는 곳(일부 앱 안 화면 등)에서는 버튼을 숨긴다
  const fs = document.getElementById('fsBtn');
  if (!document.fullscreenEnabled) { fs.hidden = true; return; }
  fs.addEventListener('click', () => {
    const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    p?.catch?.(() => { fs.hidden = true; });
  });
}
