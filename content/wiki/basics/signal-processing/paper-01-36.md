{
  "title": "两极点内侧的左边响应",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 26(1b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

令 \(q=z^{-1}\)，\(H=(1+q)^2/[(1-q/2)(1-q)]\)。求 \(|z|<1/2\) 对应的响应。

<div class="solve-flow" aria-label="推导顺序"><span>两极点以内</span><span>按正幂展开</span><span>反转两项符号</span><span>保留零拍</span></div>

## 原理与推导

部分分式为 \(2+8/(1-q)-9/(1-q/2)\)。在两个极点以内，按 \(z\) 的正幂展开。此时 \(1/(1-aq)\) 对应 \(-a^nu[-n-1]\)。起点为负一且带负号，不能照搬右边公式。

\[
h[n]=2\delta[n]+(9\cdot2^{-n}-8)u[-n-1]
\]

## 结论与核对

第零拍只剩 2。将分式同乘 \(z^2\) 后代入零也得到 2，验证左边展开的常数项。

---

北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 26(1b) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-35/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-37/)
