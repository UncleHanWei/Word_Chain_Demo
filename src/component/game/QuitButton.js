import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";



function QuitButton(props) {
  const modalRef = useRef(null);
  // 玩家是否按下「放棄」(而非「繼續玩」或關閉)
  const confirmedRef = useRef(false);
  const continueBtnRef = useRef(null);
  const updateGameState = props.updateGameState;

  // 等確認視窗完全關閉後才結束遊戲，避免與結束視窗的動畫重疊
  useEffect(() => {
    const modal = modalRef.current;
    const onHidden = () => {
      if (confirmedRef.current) {
        updateGameState(false);
      }
    };
    // 視窗開啟後預設聚焦「繼續玩」，誤觸時按 Enter 就能回到遊戲
    const onShown = () => continueBtnRef.current.focus();
    modal.addEventListener("hidden.bs.modal", onHidden);
    modal.addEventListener("shown.bs.modal", onShown);
    return () => {
      modal.removeEventListener("hidden.bs.modal", onHidden);
      modal.removeEventListener("shown.bs.modal", onShown);
    };
  }, [updateGameState]);

  return (
    <>
      <button id="quit-btn" className={`btn btn-outline-danger flex-shrink-0 ${props.hidden ? "d-none" : ""}`} type="button" data-bs-toggle="modal" data-bs-target="#quitConfirmModal">放棄</button>

      {/* 視窗放到 body 底下：手機版 .game-area 是 fixed 且有 z-index，
          視窗若在它裡面會被 body 下的 backdrop 蓋住而無法點擊。
          放到 body 下就繼承不到 App 的 text-light：文字用 text-light、關閉鈕用深色主題變白 */}
      {createPortal(
      <div ref={modalRef} data-bs-theme="dark" className="modal fade" id="quitConfirmModal" tabIndex="-1" aria-labelledby="quitConfirmModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content bg-dark text-light">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="quitConfirmModalLabel">放棄遊戲</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              確定要放棄遊戲嗎?
            </div>
            <div className="modal-footer">
              {/* 「繼續玩」放在一般習慣按確定的右側 */}
              <button type="button" className="btn btn-danger" data-bs-dismiss="modal" onClick={() => { confirmedRef.current = true; }}>放棄</button>
              <button ref={continueBtnRef} type="button" className="btn btn-primary" data-bs-dismiss="modal">繼續玩</button>
            </div>
          </div>
        </div>
      </div>,
      document.body
      )}
    </>
  );
}

export default QuitButton;