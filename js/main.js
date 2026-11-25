// 시작점: 각 모듈을 연결한다
import { initSetupScreen, openSetup } from './setup-screen.js';
import { initGame, startGame, endGame } from './game.js';
import { initResult } from './result.js';
import { initControls } from './controls.js';
import { peek } from './board.js';
import { renderLevel } from './level.js';

initGame();
initSetupScreen({ onStart: startGame });
initResult({ onAgain: startGame, onChange: openSetup });
initControls({ onStop: endGame });
renderLevel(1, 0);
peek();
