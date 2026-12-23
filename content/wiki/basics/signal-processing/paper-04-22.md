{
  "title": "从等比级数画零极点",
  "description": "北京邮电大学 2021 年 · 第五题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散系统 \(h[n]=0.8^nu[n]\)，求系统函数和零极点。

<div class="solve-flow" aria-label="推导顺序"><span>右边级数</span><span>公比小于一</span><span>原点零点与实极点</span></div>

## 原理与推导

将每一项乘 \(z^{-n}\) 再相加，得到首项一、公比 \(0.8/z\) 的级数。

\[
H(z)=\frac1{1-0.8z^{-1}}=\frac z{z-0.8}
\]

## 结论与核对

原点画空圈，正实轴 \(0.8\) 画叉，收敛域为半径 \(0.8\) 的圆外。原点是有理式的零点，虽不在级数收敛域内仍可标出。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-21/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-23/)
