// 秒數轉成 時:分:秒，例：3725 -> "1:02:05"
function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = (Math.floor(seconds / 60) % 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export default formatTime;
