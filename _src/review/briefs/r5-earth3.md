# 第五輪：地科3 講義題去除手寫答案
問題：你第三輪放進 `earth3.q.js` 的講義題，題幹直接用 `review/img/earth3/*.jpg` 掃描圖，但圖上有學生手寫答案與筆記，複習時會直接看到答案。

已有乾淨轉寫：`_src/review/cache/earth3-ocr/<同檔名>.json`（stem_html、opts、figure 比例座標、figure_marked）。請：
1. 寫 python 腳本：對每張圖，若 `figure` 非 null，依比例座標裁出圖表區，存成 `review/img/earth3/fig-<原檔名去副檔名>.png`；若 `figure_marked` 為 true，再把紅色系筆跡像素（R 明顯大於 G、B）改成白色。
2. 把 earth3.q.js 裡用到這些 jpg 當題幹的題目，改成：`stem` = 轉寫的 stem_html（＋若有圖則 `<img src="img/earth3/fig-….png">`），`opts` = 轉寫選項，type 依選項改 single/multi。一張圖含多題時，按題目內容對應拆開。
3. 答案與詳解保留原本講義詳解；若轉寫後發現答案與題目對不上，修正詳解。
4. 刪除不再被引用的原 jpg（全站 grep 確認沒有其他檔引用）。
5. node 檢查、所有圖檔存在。回報改了幾題、unclear 的處理。
