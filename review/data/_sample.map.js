REVIEW.map("_sample", {
  title: "範例　測試用心智圖", subject: "範例", color: "#2f6fd1",
  tree: {t:"範例根節點", n:"這是測試用的範例圖。", c:[
    {t:"A 力學", n:"<p>分支說明，含<b>粗體</b>。</p>", c:[
      {id:"s-a1", t:"衝量與動量", n:"<p>J ＝ FΔt ＝ Δp</p>"},
      {id:"s-a2", t:"碰撞（含逐步詳解）", n:"<p>彈性碰撞與完全非彈性碰撞。</p>"},
      {id:"s-a3", t:"純說明節點（無題）", n:"<ul><li>只有說明</li><li>沒有題目</li></ul>"}
    ]},
    {t:"B 生物動畫", c:[
      {id:"s-b1", t:"DNA 複製", n:"<p>半保留複製。</p>", anim:[{t:"範例動畫", href:"assets/sample-anim.html"}]},
      {id:"s-b2", t:"轉錄與轉譯", anim:[{t:"轉錄", href:"assets/sample-anim.html"},{t:"轉譯", href:"assets/sample-anim.html"}]},
      {id:"s-b3", t:"只有動畫沒有題", anim:[{t:"動畫", href:"assets/sample-anim.html"}]}
    ]},
    {t:"C 圖表", c:[
      {id:"s-c1", t:"含圖片的題", n:"<p>測試圖片燈箱。</p>"},
      {id:"s-c2", t:"多選題", n:"<p>多選。</p>"},
      {id:"s-c3", t:"計算題與較長標題的節點用來測試換行", n:"<p>計算。</p>"}
    ]}
  ]}
});
