先完整讀 `_src/review/CONTRACT.md`（共用約定，必須遵守）。工作目錄是網站根 `E:\家教備課\男生\總\Studyhighschool`。時間很緊：17:00 前交出，先讓全部節點都有題與詳解，再回頭補圖。

# 你的工作：複習站外殼（前端）
只寫 `review/index.html` `review/map.html` `review/list.html` `review/assets/` `review/data/_sample.map.js` `review/data/_sample.q.js` `review/netlify.toml`。

1. `review/assets/review.js`：以 `mindmap/mindmap.js` 為底複製改寫（佈局、展開收合、拖曳、縮放、全部展開/收起/置中都保留），提供全域 `REVIEW.map(code,obj)`、`REVIEW.questions(code,arr)`。map.html 讀 `?m=代號`，動態載入 `data/<m>.map.js` 與 `data/<m>.q.js`。
2. 節點：有題目的節點顯示題數徽章（例「3 題」）；有 `anim` 的節點顯示**醒目的** ▶ 動畫按鈕（顏色亮、比一般節點顯眼），點了開新分頁或在抽屜頂端用 iframe 播放（你決定，手機要好用）。原本的 `n` 說明也放在抽屜頂端。
3. 抽屜：電腦版右側滑出（約 46% 寬，可拖寬），心智圖保持可操作；手機 ≤768px 從下方升起約 55% 高，可拖把手上拉全螢幕／下拉關閉。抽屜內：節點標題、說明、題目逐題卡片（出處標籤、難度星等 lv、題型），每題「看詳解」按鈕展開答案＋詳解；「上一格／下一格」在有題目的節點間跳。Esc 關閉。純瀏覽，不判分。
4. `.steps > .st` 逐步揭露元件（上一步／下一步，顯示 2/5），SVG 內 CSS 動畫要能正常跑。圖片可點放大（燈箱）。
5. `list.html?m=physh`：無心智圖，依題目 `group` 欄位分段列出全部題目，同樣的卡片與詳解展開，附段落目錄（手機可收合）。
6. `index.html`：標題「段考複習」，四科卡片：物理（phys6 心智圖、physh「學校老師物理講義 題目與詳解」）、化學（chem2、chem3）、生物（bio3、bio4，另加一列**醒目的動畫入口**：DNA 複製 anim/dna-replication.html、轉錄 anim/transcription.html、轉譯 anim/translation.html）、地科（earth3、earth4）。每張顯示題數（載入 data 計算，或在 review.js 內維護清單）。資料檔不存在時卡片顯示「準備中」而不是壞掉。
7. 視覺：乾淨、繁中字體、深淺色模式都好看，沿用 mindmap.css 的配色變數概念；每科用 map 的 color。
8. 自備 `data/_sample.*` 範例（10 個節點、含 anim、steps、svg、img、多選、計算題）測試；用 python -m http.server 開起來，若有 headless 瀏覽器（playwright/chrome）就截圖桌面 1280 與手機 390 寬檢查，沒有就仔細檢查 CSS。
9. `netlify.toml`：publish = "."（站台根就是 review/）。全部用相對路徑，不引用 review/ 以外的檔案，不用 CDN。
回報：功能清單、截圖路徑、已知問題。
