{
  "title": "相邻矩形支路并联",
  "description": "武汉理工大学 2021 年 · 第四题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(h_1=u(t-1)-u(t-3)\)，\(h_2=u(t)-u(t-1)\)，求并联相加的冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>前一秒矩形</span><span>后两秒矩形</span><span>拼接三秒</span></div>

## 原理与推导

同一个输入同时进入两路，因此冲激响应直接相加。在一秒处，一路刚结束、另一路刚开始，两个阶跃项正负抵消。

\[
h_a(t)=u(t)-u(t-3)
\]

## 结论与核对

画高度一、从零延续到三秒的矩形。面积三等于两路面积之和。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-13/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-15/)
