// 無限模式本步剩餘秒數，剩 5 秒以下變紅
function StepTimer(props) {
  const remain = Math.max(props.timeLimit - props.stepElapsed, 0);
  return (
    <div className={remain <= 5 ? "text-danger" : ""}>
      剩餘 {remain} 秒
    </div>
  );
}

export default StepTimer;
