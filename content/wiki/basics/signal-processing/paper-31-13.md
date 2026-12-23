{
  "title": "因果前向通路的两个时间常数",
  "description": "中南大学 2021 年 · 第五题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向子系统 \(H_1=1/(s^2+4s+3)\)，求其冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>分解二次式</span><span>两路指数</span><span>面积校验</span></div>

## 原理与推导

分母因式为 \((s+1)(s+3)\)，简单极点留数分别为半与负半。因果时两个指数都取右边。

\[
h_1=\tfrac12(e^{-t}-e^{-3t})u(t)
\]

## 结论与核对

面积为三分之一，与 \(H_1(0)\) 相等。第二个指数的衰减率由负三极点决定。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-12/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-14/)
