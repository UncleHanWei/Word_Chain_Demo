import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function GameOver(props) {
  const timeCtx = props.time;
  const modalRef = useRef(null);
  const navigate = useNavigate();

  // 遊戲結束時用 Bootstrap (CDN 載入的全域 window.bootstrap) 開啟視窗
  useEffect(() => {
    if (props.show) {
      window.bootstrap.Modal.getOrCreateInstance(modalRef.current).show();
    }
  }, [props.show]);

  return (
    <div>
      <div ref={modalRef} className="modal fade" id="gameOverModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content bg-dark">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">Game Over</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              遊戲結束 <br />
              花費時間 {Math.floor(timeCtx / 3600)}:
              {(Math.floor((timeCtx / 60)) % 60).toString().padStart(2, "0")}:
              {(Math.floor((timeCtx % 60))).toString().padStart(2, "0")}
              <br />
              完成字數 {props.userAnsCount}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={() => navigate("/setting")}>再玩一次</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameOver;