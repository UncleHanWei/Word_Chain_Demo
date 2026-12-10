// 無限模式剩餘的容錯次數
function FailChance(props) {
  const remain = Math.max(props.failChance - props.failCount, 0);
  return (
    <div className="fail-chance text-end pe-5">
      機會 {remain}/{props.failChance}
    </div>
  );
}

export default FailChance;
