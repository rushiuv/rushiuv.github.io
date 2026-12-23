{
  "title": "系统实现为什么优先用积分器",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一11 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

加法器、乘法器、理想微分器和积分器，哪一种通常避免用作连续系统实现的基本模块？

<div class="solve-flow" aria-label="推导顺序"><span>高频噪声</span><span>微分放大</span><span>采用积分链</span></div>

## 原理与推导

微分把频谱乘 \(j\omega\)。噪声即使幅度很小，只要频率足够高，微分后也可能盖过目标信号。

\[
\frac{d}{dt}\sin(\omega t)=\omega\cos(\omega t)
\]

## 结论与核对

选 C。常将高阶方程改写为积分链和反馈，避免直接理想微分。

---

国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一11 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-10/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-12/)
