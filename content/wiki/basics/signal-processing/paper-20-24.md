{
  "title": "截断三角形的边缘还剩半高",
  "description": "四川大学 2020 年 · 第四题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(A(1-|t|/\tau)[u(t+\tau/2)-u(t-\tau/2)]\) 的频谱，\(\tau>0\)。

<div class="solve-flow" aria-label="推导顺序"><span>核查端点高度</span><span>拆矩形与三角</span><span>分别变换</span><span>核对总面积</span></div>

## 原理与推导

在截断位置波形仍有 \(A/2\)，所以应拆成半高矩形和半高三角形。令 \(v=\omega\tau/4\)，\(\operatorname{Sa}(v)=\sin v/v\)。矩形宽 \(\tau\)，三角形可由宽 \(\tau/2\) 的两个矩形卷积缩放得到。

## 结论与核对

\[
F=\frac{A\tau}2\operatorname{Sa}(2v)+\frac{A\tau}4\operatorname{Sa}^2(v)
\]

零频面积应为 \(3A\tau/4\)。题中按端点降至零的完整三角波处理，面积不符。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-23/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-25/)
