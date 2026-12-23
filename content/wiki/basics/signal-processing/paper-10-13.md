{
  "title": "阶跃卷积与抽样的区别",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一13 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

在卷积求导、与阶跃卷积、与延迟冲激卷积和两路反向时移后卷积中，判断哪条常用关系成立。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃限制积分域</span><span>累计过去</span><span>得到原函数</span></div>

## 原理与推导

阶跃 \(u(t-\tau)\) 要求 \(\tau\le t\)，于是有

\[
x*u=\int_{-\infty}^t x(\tau)d\tau
\]

卷积一次求导只需对其中一路求导。与延迟冲激卷积得到 \(x(t-t_0)\)，而点乘才是抽样。

## 结论与核对

选 B。两路相反时移相互抵消后得到 \(x*x\)，通常不会还原为 \(x\)。

---

国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一13 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-12/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-14/)
