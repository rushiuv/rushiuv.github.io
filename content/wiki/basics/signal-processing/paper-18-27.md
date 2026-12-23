{
  "title": "稳定双边序列如何配两种展开",
  "description": "清华大学 2022 年 · 第二题第4小题(2c)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=z/[(z-3)(z-1/3)]\)，求中间环域的冲激响应和因果性。

<div class="solve-flow" aria-label="推导顺序"><span>外极点向左</span><span>内极点向右</span><span>单位圆在域内</span></div>

## 原理与推导

环域 \(1/3<|z|<3\) 内，外极点三须作左序列，内极点三分之一须作右序列。原两权重分别为 \(3/8,-3/8\)，左展开额外翻号。

## 结论与核对

\[
h=-\tfrac38[3^nu[-n-1]+3^{-n}u[n]].
\]

 两端都衰减，单位圆落在域内，稳定而非因果。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-26/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-28/)
