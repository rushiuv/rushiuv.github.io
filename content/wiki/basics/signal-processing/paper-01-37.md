{
  "title": "环形收敛域如何产生双边序列",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 26(1c) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

令 \(q=z^{-1}\)，\(H=(1+q)^2/[(1-q/2)(1-q)]\)。求 \(1/2<|z|<1\) 下的响应。

<div class="solve-flow" aria-label="推导顺序"><span>分开看极点</span><span>大极点向左</span><span>小极点向右</span><span>取域的交集</span></div>

## 原理与推导

拆成 \(2+8/(1-q)-9/(1-q/2)\)。对半径 1 的极点，现在位于内侧，所以它贡献左边项。对半径 0.5 的极点，位于外侧，所以它贡献右边项。

\[
h[n]=2\delta[n]-8u[-n-1]-9\cdot2^{-n}u[n]
\]

## 结论与核对

负一拍为 \(-8\)，零拍为 \(-7\)。若两项反向选取，要求半径同时大于 1 又小于 0.5，交集为空。

---

北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 26(1c) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-36/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-38/)
