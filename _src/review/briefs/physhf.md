先完整讀 `_src/review/CONTRACT.md`（共用約定，必須遵守）。工作目錄是網站根 `E:\家教備課\男生\總\Studyhighschool`。**以快為主**，越快交越好。

# 你的工作：物理「學校老師物理講義」區（快速搬移版）
只寫 `review/data/physhf.map.js` `review/data/physhf.q.js` `review/img/physhf/`。
- 檔名是 physhf，但檔案內容的代號一律寫 `"physh"`（`REVIEW.map("physh",…)`、`REVIEW.questions("physh",…)`），題目 id 用 `physh-001` 起。
- 來源：網站 `physics/u6講.html`（68 張題卡全解；先 grep 找 `_src/` 裡產生它的 json／腳本，直接從結構化資料轉最快）。**照搬題目與詳解，不重新核對、不重算、不補圖**，只做格式轉換。
- 每題加 `group`（依講義段落，如例題、類題、作業與章節名），順序照原頁。題目用到的圖複製到 `review/img/physhf/`，路徑改成 `img/physhf/檔名`。
- physhf.map.js：`REVIEW.map("physh",{title:"學校老師物理講義　動量與角動量", subject:"物理", color:"#2f6fd1", tree:{t:"學校老師物理講義", c:[每個段落一個節點 {id, t}]}})`，題目 node 填所屬段落 id。
- 用 node 檢查語法、題數＝原頁題卡數、node 都存在。回報題數。
