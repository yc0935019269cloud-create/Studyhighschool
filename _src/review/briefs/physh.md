先完整讀 `_src/review/CONTRACT.md`（共用約定，必須遵守）。工作目錄是網站根 `E:\家教備課\男生\總\Studyhighschool`。時間很緊：17:00 前交出，先讓全部節點都有題與詳解，再回頭補圖。

# 你的工作：物理「學校老師物理講義」題目與詳解區
只寫 `review/data/physh.map.js` `review/data/physh.q.js` `review/img/physh/` `_src/review/cache/physh/`。
- 來源：網站 `physics/u6講.html`（已有 68 張題卡全解，原始資料可能在 `_src/` 內，先 grep "u6講" 找建置腳本與 json），原 PDF 是網站根的 `物理講義.pdf`（用 python/pymupdf 讀文字與頁圖）。
- 把全部題目搬成 physh.q.js：每題加 `group`（依講義段落，如「例題」「類題」「作業」與章節名），順序照講義；題目圖片複製到 `review/img/physh/` 並改路徑。
- **逐題對照 PDF 重新核對**題目文字與答案、重算數值；有錯就改，並在回報列出改了哪些。
- 難概念（碰撞、質心、角動量、衝量面積）補 SVG 圖或 steps 逐步動畫，至少 10 題。
- physh.map.js：`REVIEW.map("physh",{title:"學校老師物理講義　動量與角動量", subject:"物理", color:"#2f6fd1", tree:{t:"…", c:[依段落列出節點，每段一個 id]}})`，題目的 node 填所屬段落 id（list.html 用 group 分段，map 留作目錄）。
