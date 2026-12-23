{
  "title": "有限长等比序列的可去奇点",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 二7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(2^{-n}(u[n]-u[n-10])\) 的 Z 变换和收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>窗口截十项</span><span>有限求和</span><span>排除原点</span></div>

## 原理与推导

阶跃差仅保留零到九号样点。设 \(q=z^{-1}/2\)，十项等比和为

\[
X(z)=\sum_{n=0}^9q^n=\frac{1-q^{10}}{1-q}
\]

当 \(q=1\) 时回到原和，结果为十。

## 结论与核对

收敛域 \(|z|>0\)。\(z=1/2\) 并非极点，分子分母同时为零导致的表面奇点可以消去。

---

国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 二7 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-21/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-23/)
