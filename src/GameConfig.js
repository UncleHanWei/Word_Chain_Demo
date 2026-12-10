const GameConfig = {
  difficulty_map: {"Easy": 5, "Normal": 8, "Hard": 10},
  // 棋盤模式各難度的顯示名稱
  difficulty_labels: {"Easy": "簡單", "Normal": "普通", "Hard": "困難"},
  // 無限模式各難度：顯示名稱、每一步限時 (秒) 與可容錯次數
  infinity_difficulty_map: {
    "Easy": { label: "簡單", timeLimit: 60, failChance: 10 },
    "Normal": { label: "普通", timeLimit: 40, failChance: 7 },
    "Hard": { label: "困難", timeLimit: 30, failChance: 5 },
    "Hell": { label: "地獄", timeLimit: 15, failChance: 3 },
    "Purgatory": { label: "煉獄", timeLimit: 10, failChance: 0 },
  },
  // 無限模式每列格數
  infinity_board_size: 5,
}

export default GameConfig;
