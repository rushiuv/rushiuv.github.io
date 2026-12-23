{
  "title": "反馈增益的稳定区间",
  "description": "福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 七2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果负反馈系统前向 \(1/[(s+3)(s-2)]\)，反馈常数 \(K\)，求稳定范围。

<div class="solve-flow" aria-label="推导顺序"><span>写特征式</span><span>比较根和与积</span><span>排除原点极点</span></div>

## 原理与推导

闭环特征多项式是 \(s^2+s+K-6\)。两个根的和恒为负一，积为 \(K-6\)。若为共轭根则实部为负二分之一，若为实根须保证同为负数。

\[
K>6
\]

## 结论与核对

等号时有原点极点，冲激响应不绝对可积。小于六时积为负，必有一个增长模态。

---

福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 七2 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-19/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-21/)
