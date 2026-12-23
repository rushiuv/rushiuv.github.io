{
  "title": "初态和输入都减半时如何快速缩放",
  "description": "西安理工大学 2020 年 · 第3题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

线性系统在初态 \(x_0\) 和激励 \(f\) 下产生 \((2e^{-3t}+\sin2t)u(t)\)。初态与激励同时减半，求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>初态乘半</span><span>输入乘半</span><span>总响应乘半</span></div>

## 原理与推导

全响应由零输入和零状态两部分相加。前者对初态线性，后者对输入线性。当这两个独立部分都乘同一系数时，可以对原全响应整体乘该系数。

## 结论与核对

\[
y_4=(e^{-3t}+\tfrac12\sin2t)u(t)
\]

若只减半输入，则不能对完整波形这样处理。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-06/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-08/)
