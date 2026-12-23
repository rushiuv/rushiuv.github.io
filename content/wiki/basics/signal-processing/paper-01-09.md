{
  "title": "两个信号的能量何时能相加",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 8 页 · 原题 9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

在同一观测区间内，将两个正交信号相加，合成能量如何计算？

<div class="solve-flow" aria-label="推导顺序"><span>展开模平方</span><span>找交叉项</span><span>正交消项</span><span>能量相加</span></div>

## 原理与推导

能量是长度的平方。展开模平方会出现两个交叉项，它们互为共轭，合起来取内积实部的两倍。

\[
E=E_1+E_2+2\operatorname{Re}\langle f_1,f_2\rangle
\]

正交意味着内积为零，恰如直角三角形的两条直角边。若两信号完全相同，相加后幅度加倍，能量变成四倍。

## 结论与核对

同区间选 C。若题意指全时域能量，仅知道有限区间正交还不够，区间外也可能贡献交叉项。

---

北京工业大学 2021 · 信号与系统 · 题册第 8 页 · 原题 9 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-08/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-10/)
