{
  "title": "两极点的因果单位样值响应",
  "description": "厦门大学 2020 年 · 第4题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \((1-3q/4+q^2/8)y=(3-q/2)f\)，\(q\) 为单位延迟，求单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>分解分母</span><span>外域展开</span><span>首拍核对</span></div>

## 原理与推导

令 \(q=z^{-1}\)，将系统函数分解为 \(4/(1-q/2)-1/(1-q/4)\)。选择两极点外部收敛域，两项都是因果指数。

\[
h[n]=[4(1/2)^n-(1/4)^n]u[n]
\]

## 结论与核对

零号为三，一号为 \(7/4\)。直接递推为三的四分之三减二分之一，结果一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-09/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-11/)
