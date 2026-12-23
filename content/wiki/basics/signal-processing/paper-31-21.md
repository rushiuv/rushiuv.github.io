{
  "title": "负实极点产生交替序列",
  "description": "中南大学 2021 年 · 第七题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(H=z^2/[(z+1)(z+2)]\)，求单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>负一极点</span><span>负二极点</span><span>两指数相加</span></div>

## 原理与推导

先除以 \(z\) 再分式分解，得到 \(H=-z/(z+1)+2z/(z+2)\)。因果条件取两极点外域。

\[
h[k]=[2(-2)^k-(-1)^k]u[k]
\]

## 结论与核对

首两拍为一和负三。负极点决定符号交替，模为二的极点决定幅度持续放大。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-20/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-22/)
