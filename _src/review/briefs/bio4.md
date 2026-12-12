先完整讀 `_src/review/CONTRACT.md`（共用約定，必須遵守）。工作目錄是網站根 `E:\家教備課\男生\總\Studyhighschool`。時間很緊：17:00 前交出，先讓全部節點都有題與詳解，再回頭補圖。

# 你的工作：生物第4單元 心智圖題目
只寫 `review/data/bio4.map.js` `review/data/bio4.q.js` `review/img/bio4/` `_src/review/cache/bio4/` `review/anim/`。
- map：從 `mindmap/bio4.html` 轉成約定格式，加 id，刪 href。
- **範圍是學測（高一必修生物）**，題目不可出到選修生物的深度（例如不要考選修才有的分子細節、酵素動力學、複雜連鎖圖距計算等）；難題靠情境、圖表判讀、跨概念推理，而不是超綱知識。拿不準就對照 `E:\家教備課\男生\生物\講義` 與網站 `biology/u4-*.html`（已精修的單元見 sessionnote.md 的注意事項，例如同染色體遠距可近似獨立的說法）。
- 題目：每個有 id 節點 2–3 題偏難。來源：大考中心歷屆學測自然（生物題）可上網抓，網站 `biology/u4-*.html` 現有題目與詳解可重用，不足自編。
- 難概念用 SVG／steps 逐步動畫（例如減數分裂染色體、遺傳棋盤方格、譜系推理）。
- 動畫：把網站 `animation/dna-replication.html` `transcription.html` `translation.html` 複製到 `review/anim/`，修正其中引用 review/ 以外資源的路徑（必要時一併複製到 review/anim/ 內），確保獨立可開；返回連結改成 `../index.html`。在 bio4 map 中對應的 DNA 複製、轉錄、轉譯節點加 `anim` 欄位（href 寫 `anim/xxx.html`），相關題目的詳解也附「▶ 看動畫」文字連結 `<a href="anim/xxx.html" target="_blank">`（這是唯一允許的 a 標籤用法）。

