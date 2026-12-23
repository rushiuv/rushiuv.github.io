{
  "title": "两音总功率",
  "description": "福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 五4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(4\cos(700\pi t+4\pi/3)+8\sin(2100\pi t+7\pi/16)\) 的总平均功率。

![两音总功率](/images/signal819/papers/paper-07-17.svg)

<div class="solve-flow" aria-label="推导顺序"><span>波形平方</span><span>交叉项平均为零</span><span>两功率相加</span></div>

## 原理与推导

对平方作周期平均。不同整次谐波的乘积可化为和频与差频，两项在公共周期内的平均值都是零。单个正弦平方的平均值为峰值平方的一半。

\[
P=\tfrac12(4^2+8^2)=40
\]

## 结论与核对

允许直接相加功率的依据是正交。若频率相同，必须先考虑相位叠加。

---

福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 五4 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-16/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-18/)
