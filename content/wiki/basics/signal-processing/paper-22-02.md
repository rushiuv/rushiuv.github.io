{
  "title": "交替矩形段的 Z 变换",
  "description": "武汉理工大学 2021 年 · 第一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

正整数 \(T\)，从零号起每 \(T\) 拍在正一、负一之间交替，求 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>首段求和</span><span>延迟反号</span><span>等比累加</span></div>

## 原理与推导

首段含 \(T\) 个一，变换是 \((1-z^{-T})/(1-z^{-1})\)。后面每段相对前一段延迟 \(T\) 拍并反号，形成公比 \(-z^{-T}\) 的无限级数。

\[
F(z)=\frac{1-z^{-T}}{(1-z^{-1})(1+z^{-T})}
\]

## 结论与核对

收敛域 \(|z|>1\)。取 \(T=1\) 得 \(1/(1+z^{-1})\)，即逐拍交替的序列。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-01/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-03/)
