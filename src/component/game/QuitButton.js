import { useEffect, useRef } from "react";



function QuitButton(props) {
  const modalRef = useRef(null);
  // 玩家是否按下「放棄」(而非「繼續玩」或關閉)
  const confirmedRef = useRef(false);
  const updateGameState = props.updateGameState;

  // 等確認視窗完全關閉後才結束遊戲，避免與結束視窗的動畫重疊
  useEffect(() => {
    const modal = modalRef.current;
    const onHidden = () => {
      if (confirmedRef.current) {
        updateGameState(false);
      }
    };
    modal.addEventListener("hidden.bs.modal", onHidden);
    return () => modal.removeEventListener("hidden.bs.modal", onHidden);
  }, [updateGameState]);

  return (
    <>
      <button id="quit-btn" className="btn btn-success w-75" type="button" data-bs-toggle="modal" data-bs-target="#quitConfirmModal">放棄</button>

      <div ref={modalRef} className="modal fade" id="quitConfirmModal" tabIndex="-1" aria-labelledby="quitConfirmModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content bg-dark">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="quitConfirmModalLabel">放棄遊戲</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              確定要放棄遊戲嗎?
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">繼續玩</button>
              <button type="button" className="btn btn-danger" data-bs-dismiss="modal" onClick={() => { confirmedRef.current = true; }}>放棄</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default QuitButton;