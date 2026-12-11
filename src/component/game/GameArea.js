import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import GameConfig from '../../GameConfig';
import WordSource from "../../WordSource.json"

import Timer from './Timer';
import FailChance from './FailChance';
import StepTimer from './StepTimer';
import GameTopic from './GameTopic';
import RemindingArea from './RemindingArea';
import GameBoard from './GameBoard';
import InputArea from './InputArea';
import QuitButton from './QuitButton';
import GameOver from './GameOver';


function GameArea() {
  const navigate = useNavigate();
  // 提示訊息；id 每次遞增，同樣的訊息再出現也會重新跳出通知
  const [msg, updateMsgState] = useState({ text: "", id: 0 });
  const getMsg = useCallback(text => updateMsgState(m => ({ text, id: m.id + 1 })), []);
  // 開局隨機題目，只在第一次 render 時決定
  const [initialTopic] = useState(
    () => WordSource.topic[Math.floor(Math.random() * WordSource.topic.length)]
  );
  // 玩家依序填入的字，棋盤、目前格子位置、已用過的字都由它推導
  const [answers, updateAnswers] = useState([]);
  const topic = answers.length > 0 ? answers[answers.length - 1] : initialTopic;
  // 造過的詞，每個詞 = 前一個字 + 該次填入的字
  const usedWords = answers.map((ans, i) => (i === 0 ? initialTopic : answers[i - 1]) + ans);
  const gameMode = window.localStorage.getItem("gameMode") || "board";
  const isInfinity = gameMode === "infinity";
  const difficulty = window.localStorage.getItem("difficulty") || "Easy";
  const infinityDifficulty = window.localStorage.getItem("infinityDifficulty") || "Easy";
  // 無限模式：每一步限時與可容錯次數
  const { timeLimit, failChance } = isInfinity ? GameConfig.infinity_difficulty_map[infinityDifficulty] : {};
  const boardSize = isInfinity ? GameConfig.infinity_board_size : GameConfig.difficulty_map[difficulty];
  // 無限模式沒有目標格數
  const gameTarget = isInfinity ? Infinity : boardSize * boardSize;
  // 遊戲結束時顯示的模式與難度
  const modeLabel = isInfinity
    ? `無限模式（${GameConfig.infinity_difficulty_map[infinityDifficulty].label}）`
    : `棋盤模式（${GameConfig.difficulty_labels[difficulty]}）`;
  const [timeCount, updateTime] = useState(0);
  const [gameState, updateGameState] = useState(true);
  const [failCount, updateFailCount] = useState(0);
  // 本步已經過的秒數，答對或超時後歸零
  const [stepElapsed, updateStepElapsed] = useState(0);

  // 遊戲結束：按下放棄、填滿棋盤，或 (無限模式) 失敗次數超過可容錯次數
  const isGameOver = !gameState || answers.length >= gameTarget || (isInfinity && failCount > failChance);

  const tick = useCallback(() => {
    updateTime(t => t + 1);
    updateStepElapsed(s => s + 1);
  }, []);

  const addAnswer = (ans) => {
    updateAnswers(prev => [...prev, ans]);
    updateStepElapsed(0);
  };

  // 只有無限模式會累計失敗次數
  const addFail = () => {
    if (isInfinity) {
      updateFailCount(c => c + 1);
    }
  };

  // 無限模式：本步時間到算一次失敗，並重新倒數
  useEffect(() => {
    if (isInfinity && !isGameOver && stepElapsed >= timeLimit) {
      updateFailCount(c => c + 1);
      updateStepElapsed(0);
      getMsg('時間到');
    }
  }, [isInfinity, isGameOver, stepElapsed, timeLimit, getMsg]);

  // 手機鍵盤打開時可見區域 (visual viewport) 會變小或位移，
  // 同步成 CSS 變數，讓手機版的遊戲畫面貼齊鍵盤上方的可見區域 (見 index.css)
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) {
      return;
    }
    const root = document.documentElement.style;
    const update = () => {
      root.setProperty("--vv-height", `${vv.height}px`);
      root.setProperty("--vv-top", `${vv.offsetTop}px`);
    };
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
      root.removeProperty("--vv-height");
      root.removeProperty("--vv-top");
    };
  }, []);

  return (
    <>
      <GameOver show={isGameOver} time={timeCount} userAnsCount={answers.length} modeLabel={modeLabel} />
      <div className="game-area">
        {/* 錯誤訊息浮在遊戲畫面中央 */}
        <RemindingArea msg={msg} />
        <div className="row mt-4">
          <div className="col-6">
            <Timer time={timeCount} running={!isGameOver} onTick={tick} />
          </div>
          <div className="col-6">
            {isInfinity && <FailChance failChance={failChance} failCount={failCount} />}
          </div>
        </div>
        {isInfinity && (
          <div className="row mt-2">
            <div className="col-12 d-flex justify-content-center">
              <StepTimer timeLimit={timeLimit} stepElapsed={stepElapsed} />
            </div>
          </div>
        )}
        <div className="row mt-4">
          <div className="col-12 d-flex justify-content-center">
            <GameTopic topic={topic} />
          </div>
        </div>
        <div className="row mt-4 board-row">
          <div className="col-12">
            <GameBoard answers={answers} boardSize={boardSize} gameTarget={gameTarget} />
          </div>
        </div>
        {/* 放棄 | 輸入框 | 確認，三者之間留間距避免誤按 */}
        <div className="row mt-4 mb-5 input-row">
          <div className="col-12 d-flex justify-content-center gap-3 px-4">
            {/* 遊戲結束時只隱藏按鈕，保留確認視窗，避免視窗開著時被卸載 */}
            <QuitButton updateGameState={updateGameState} hidden={isGameOver} />
            {/* 遊戲進行中才顯示輸入框 */}
            {!isGameOver && (
              <InputArea
                topic={topic} addAnswer={addAnswer}
                usedWords={usedWords} addFail={addFail}
                updateMsg={getMsg}
              />
            )}
            {/* 遊戲結束後 (關掉結束視窗也看得到) 改顯示離開的按鈕 */}
            {isGameOver && (
              <>
                <button type="button" className="btn btn-lg btn-secondary w-50" onClick={() => navigate("/")}>回首頁</button>
                <button type="button" className="btn btn-lg btn-primary w-50" onClick={() => navigate("/setting")}>再玩一次</button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default GameArea;
