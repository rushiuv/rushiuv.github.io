{
  "title": "低通中的线性相位",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 56 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

低通在 \(|\omega|<\pi\) 有 \(H=2e^{-3j\omega}\)，带外为零。输入为 \(\sin2t+2\sin6t\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>六被滤除</span><span>二通过</span><span>加倍并延迟</span></div>

## 原理与推导

两个正弦的角频率分别为二和六，只有二小于截止值。通带增益二，负线性相位等效于将整个信号向右移三秒。

## 结论与核对

选 B，

\[
y(t)=2\sin(2(t-3)).
\]

 二弧度每秒乘三秒后相位差为六弧度。

---

华北电力大学 2021 · 信号与系统 · 题册第 56 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-04/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-06/)
