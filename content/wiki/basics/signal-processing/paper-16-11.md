{
  "title": "包含零拍的左边指数",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一11 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((1/2)^nu[-n]\) 的双边 Z 变换与收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>反向改下标</span><span>从零求和</span><span>内圆收敛</span></div>

## 原理与推导

令 \(m=-n\)，原来向负无穷求和转为从零向正方向求和，公比变成 \(2z\)。

\[
X(z)=\sum_{m=0}^\infty(2z)^m=\frac1{1-2z}
\]

## 结论与核对

收敛域 \(|z|<1/2\)。零点代入得到一，表明零号样点包含在内，与 \(u[-n-1]\) 有区别。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一11 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-10/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-12/)
