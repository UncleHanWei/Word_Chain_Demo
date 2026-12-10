import { useState } from "react";
import { Link } from "react-router-dom";
import GameConfig from "../GameConfig";

const handleChange = event => {
  window.localStorage.setItem("difficulty", event.target.value);
};

// 無限模式的難度分開存，避免切回棋盤模式時讀到棋盤模式沒有的難度
const changeInfinityDifficulty = event => {
  window.localStorage.setItem("infinityDifficulty", event.target.value);
};


function Setting() {
  const [gameMode, setGameMode] = useState(() => window.localStorage.getItem("gameMode") || "board");
  const difficulty = window.localStorage.getItem("difficulty") || "Easy";
  const infinityDifficulty = window.localStorage.getItem("infinityDifficulty") || "Easy";

  const changeGameMode = event => {
    window.localStorage.setItem("gameMode", event.target.value);
    setGameMode(event.target.value);
  };

  return (
    <div>
      <div className="row">
        <div className="col-8 m-auto">
          <h1 className="w-100">Game Setting</h1>
        </div>
      </div>
      <div className="row mt-5">
        <div className="col-10 col-xl-8 m-auto bg-secondary rounded p-3">
          <div className="row">
            <div className="col-12">

              <div className="input-group mb-3">
                <label className="input-group-text" htmlFor="player-mode">人數模式</label>
                <select className="form-select" id="player-mode">
                  <option value={1}>單人模式</option>
                </select>
              </div>
            </div>

          </div>
          <div className="row">
            <div className="col-12">

              <div className="input-group mb-3">
                <label className="input-group-text" htmlFor="game-mode">遊戲模式</label>
                <select className="form-select" id="game-mode" onChange={changeGameMode} value={gameMode}>
                  <option value={"board"}>棋盤模式</option>
                  <option value={"infinity"}>無限模式</option>
                </select>
              </div>
            </div>

          </div>
          <div className="row">
            <div className="col-12">

              <div className="input-group mb-3">
                <label className="input-group-text" htmlFor="difficulty">遊戲難度</label>
                {gameMode === "infinity" ? (
                  <select key="infinity" className="form-select" id="difficulty" onChange={changeInfinityDifficulty} defaultValue={infinityDifficulty}>
                    {Object.entries(GameConfig.infinity_difficulty_map).map(([name, { label, timeLimit, failChance }]) => (
                      <option key={name} value={name}>{label} (每步 {timeLimit} 秒 / 可錯 {failChance} 次)</option>
                    ))}
                  </select>
                ) : (
                  <select key="board" className="form-select" id="difficulty" onChange={handleChange} defaultValue={difficulty}>
                    {Object.entries(GameConfig.difficulty_labels).map(([name, label]) => (
                      <option key={name} value={name}>{label}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>

          </div>
          <div className="row mt-3">
            <div className="col-12">
              <Link className="btn btn-success w-75" to={"/game"}>開始遊戲</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Setting;
