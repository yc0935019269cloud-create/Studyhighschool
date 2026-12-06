# 二段檢討題目原稿格式（_src/exam2/<科>.src.txt，UTF-8）

科代碼：phy 物理、chem 化學、bio 生物、earth 地科。頁面圖：_src/exam2/pages/<科>_<頁>.jpg（已轉正，200dpi）。

## 區塊
```
## sec1|一、單選題（每題 3 分）
<p>（可選）一段 HTML 說明</p>

@STEM g21|題組 21–24 共同題幹|題組|earth_3:0.05,0.10,0.95,0.40
Q: 題組共同敘述 HTML（表格、圖說都寫在這裡）
@END

@Q 1|第 1 題|動量與衝量|phy_1:0.05,0.10,0.95,0.18
Q: 題目全文 HTML。選項寫成 <span class="opts">(A) …　(B) …　(C) …　(D) …</span>
ANS: (C)
STATUS: ok
STU: (C) ✔
K: <p>這題考什麼觀念（一兩句點破）</p>
S:
<p>一步步推導／說理；數理題一定寫算式，算式可用 <p class="eq">…</p></p>
<p>選擇題要逐一說明各選項對錯。</p>
T: <p>常見陷阱、易錯點</p>
@END
```

- `@Q id|題號標籤|考點標籤|裁圖`：id 用題號（例 1、21、5-7a），同科不可重複。裁圖 `頁:左,上,右,下`，0–1 比例；跨區用 `;` 串多框。
- 欄位：Q 題目、ANS 正確答案、STATUS（`ok` 或 `待確認｜原因`）、STU 學生手寫作答與對錯（看不出就省略或寫「未作答／看不清」）、K 觀念、S 推導、T 陷阱。欄位可多行，直到下一個欄位名或 @END。
- 標點用全形中文；上下標用 <sub>/<sup>；不用 LaTeX。
- 預覽裁圖：`python _src/build_exam2.py --preview phy_1:0.05,0.1,0.95,0.18 <scratch>/p.jpg`，再用 Read 看圖。
- 重建：`python _src/build_exam2.py`（產生 exam2/*.html、exam2/img/、首頁卡片）。
