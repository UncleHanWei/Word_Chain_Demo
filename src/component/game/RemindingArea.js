// 輸入錯誤等提示：浮在遊戲畫面中央的半透明通知，數秒後淡出 (見 index.css)
function RemindingArea(props) {
  if (!props.msg.text) {
    return null;
  }
  // key 隨每次訊息改變，讓同樣的訊息也重新播放動畫
  return (
    <div key={props.msg.id} className="reminding-toast" role="alert">
      {props.msg.text}
    </div>
  );
}

export default RemindingArea;
