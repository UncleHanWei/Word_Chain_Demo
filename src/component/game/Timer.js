import { useEffect } from 'react';


function Timer(props) {
  const timeCtx = props.time;
  const gameState = props.running;
  const onTick = props.onTick;
  // onTick 用函式更新時間，interval 不必每秒重建
  useEffect(() => {
    if(gameState) {
      const interval = setInterval(
        () => {
          onTick()
        }, 1000);
      return () => clearInterval(interval);
    }
  }, [onTick, gameState]);


  return (
    <div className="timer text-start ps-5">
      {Math.floor(timeCtx / 3600)}:
      {(Math.floor((timeCtx / 60)) % 60).toString().padStart(2, "0")}:
      {(Math.floor((timeCtx % 60))).toString().padStart(2, "0")}
    </div>
  );
}

export default Timer;
