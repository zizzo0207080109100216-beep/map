// AEDアイコン
const aedIcon = L.icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/AED_heart.png', // 例: 公開アイコンURL
  iconSize: [32, 32], // アイコンサイズ
  iconAnchor: [16, 32], // ピンの位置
  popupAnchor: [0, -32]
});

// 取得済みアイコン（色違い）
const aedIconCollected = L.icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/89/AED_heart_green.png', // 緑色版
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});
