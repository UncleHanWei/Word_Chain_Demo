import { useEffect, useRef } from "react";
import BoardGrid from "./BoardGrid";


function GameBoard(props) {
  const gameTarget = props.gameTarget;
  const answers = props.answers;
  const boardSize = props.boardSize;
  const areaRef = useRef(null);

  useEffect(() => {
    document.documentElement.style.setProperty("--board-size", boardSize);
  }, [boardSize])

  // 自動捲動到目前要填的格子；手機鍵盤開關使棋盤區域變大小時也重新捲動
  useEffect(() => {
    const scrollToCurrent = () => {
      const current = areaRef.current.querySelector(".border-5");
      if (current) {
        current.scrollIntoView({ block: "nearest" });
      }
    };
    scrollToCurrent();
    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener("resize", scrollToCurrent);
      return () => vv.removeEventListener("resize", scrollToCurrent);
    }
  }, [answers.length])

  // 格子數至少填滿棋盤；若目標比棋盤大 (無限模式)，則隨進度多補一格給下一個字
  const gridCount = Math.max(boardSize * boardSize, Math.min(answers.length + 1, gameTarget));
  const grids = [];
  for (let i = 0; i < gridCount; i++) {
    // 下一個要填的格子加上框線
    const highlight = i === answers.length ? "border-5 border-secondary-subtle" : "";
    grids.push(<BoardGrid key={i} value={answers[i] ?? ""} class={highlight} />);
  }

  return (
    <div className="row">
      <div ref={areaRef} className="col-11 m-auto board-area">
        {grids}
      </div>
    </div>
  );
}

export default GameBoard;
