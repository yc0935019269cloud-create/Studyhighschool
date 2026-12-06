# 維護規則
- 先閱讀 sessionnote.md；地科與生物參考檔案位置記錄於其中。
- 保留既有題目ID、書籤、圖片、詳解與科目切換。優先修改 _src 的JSON與生成器，再重建。
- 新增內容不得只放在單一頁：同步科目目錄、側欄、前後頁與首頁入口。
- sources.html 的頁碼是PDF順序；不要誤用印刷頁碼。
- 366頁原頁完整收錄，不代表每一道原題均已新寫詳解；96題是新編檢核，不是原題總量。
- 圖示與互動必須保留正確方向、因果關係與適用前提；OCR不能直接視為可信定稿。
- 驗證 python _src/validate_handouts.py，必要時檢查桌面與390px手機版互動。
- 提交前檢查git差異，避免夾帶物理、化學及其他對話的未提交修改。

- 使用者已要求以先前單元為範本：原頁截圖配文字解說；不要再加大型概念流程卡或在首頁另設獨立追加清單。新章節需融合在現有卡片裡。
- 主重建入口 _src/build_handouts.py 會呼叫 rebuild_layout.py 與 integrate_navigation.py；兩者是新版交付的最終輸出層。

## 最新品質規則（優先於前面的批次流程）
- 使用者要求品質優先，一個單元一個單元慢慢做。不得再將相同大圖加短句模板批次套用。
- 以既有biology/u1-5.html、u1-4.html的文字層次、表格、框色、精確裁圖與完整解題為參照。先讀原資料，完整鋪陳概念與推導。
- 已逐篇精修：biology/3-1、earth/4-1、biology/3-2；其餘13篇新單元仍為待重寫草稿。
- 只跑欲修改單元的獨立腳本：python _src/build_biology_3_1.py、python _src/build_earth_4_1.py、python _src/build_biology_3_2.py。個別精修來源在 _src/units/；要保留rebuild_layout.py最後的個別覆寫hook。

- 最新工作節奏：地科一單元 → 生物一單元，品質優先。開始、成稿、驗證、發布各階段立即更新sessionnote.md，讓Claude可接手；下一組earth/4-2 → biology/3-3。
- earth/4-1六組涵蓋原小試1–8，biology/3-2六組涵蓋原經典演練1–12；96是16篇的練習卡組總數，已精修兩頁改採原題題組，不能再稱96題全為另編新題。
- 二段檢討頁 exam2/ 只改 _src/exam2/*.src.txt 再跑 build_exam2.py；答案為自行推導，「待確認」題需等老師答案再改，不可照抄學生手寫。
