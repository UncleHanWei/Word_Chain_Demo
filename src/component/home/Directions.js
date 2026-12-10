import GameConfig from "../../GameConfig";

// 例：簡單 5×5、普通 8×8、困難 10×10
const boardSizeText = Object.entries(GameConfig.difficulty_map)
  .map(([name, size]) => `${GameConfig.difficulty_labels[name]} ${size}×${size}`)
  .join("、");

function Directions() {
  return (
    <div>

      <button type="button" className="btn btn-primary w-75" data-bs-toggle="modal" data-bs-target="#directionsModal">
        遊戲說明
      </button>

      <div className="modal fade" id="directionsModal" tabIndex="-1" aria-labelledby="directionsModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content bg-dark">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="directionsModalLabel">遊戲說明</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body text-start">
              <li><span>玩家先選擇遊戲模式(棋盤模式、無限模式)與難度</span></li>
              <li><span>遊戲一開始畫面會隨機出現一個字，玩家必須用該字造詞並進行接龍</span></li>
              <li><span>每次造詞只能使用兩個字的詞(即除了題目的字之外，再加一字的詞，例如:題目為"天"，造詞"天才"，玩家則需要輸入 "才" 字)</span></li>
              <li><span>同一個字可以重複使用，但同一個詞不能造兩次</span></li>
              <li>
                <span>棋盤模式：難度決定棋盤大小({boardSizeText})，遊戲持續至玩家填滿棋盤(玩家勝利)或按下放棄鍵(玩家失敗)</span>
              </li>
              <li>
                <span>無限模式：沒有格數上限，接得越長越好，但每一步都有時間限制。造出不存在的詞、造重複的詞或超過時間，都會用掉一次機會；機會用完後再失敗一次，遊戲就結束</span>
                <ul>
                  {Object.entries(GameConfig.infinity_difficulty_map).map(([name, { label, timeLimit, failChance }]) => (
                    <li key={name}>
                      {label}：每步 {timeLimit} 秒，{failChance > 0 ? `可失敗 ${failChance} 次` : "不能失敗"}
                    </li>
                  ))}
                </ul>
              </li>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Directions;
