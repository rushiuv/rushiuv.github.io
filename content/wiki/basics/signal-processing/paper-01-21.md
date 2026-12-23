{
  "title": "已知极点和初值还差什么",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 19 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

某系统的极点为 \(-2\pm j\)，且 \(h(0^+)=-4\)。在因果、仅有这对单极点且无直通的条件下，能写出怎样的传递函数？

<div class="solve-flow" aria-label="推导顺序"><span>共轭极点</span><span>列分母</span><span>初值约束首项</span><span>常数仍未知</span></div>

## 原理与推导

将共轭因子相乘得到 \(s^2+4s+5\)。严格真分式的分子至多一次，记为 \(bs+c\)。初值定理只能读出最高次项的比例。

\[
\lim_{s\to\infty}sH(s)=b=-4
\]

常数项被高次幂压掉，无法由这一条测量反推。

## 结论与核对

\(H(s)=(-4s+c)/(s^2+4s+5)\)，实系数系统中 \(c\) 可为任意实数。再测直流增益才可用 \(c=5H(0)\) 确定它。

---

北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 19 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-20/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-22/)
