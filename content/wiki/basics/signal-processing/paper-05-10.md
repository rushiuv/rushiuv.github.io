{
  "title": "同时反转两个卷积因子",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一10 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(y(t)=x(t)*h(t)\)，求 \(x(-t)*h(-t)\) 与它的关系。

<div class="solve-flow" aria-label="推导顺序"><span>展开卷积</span><span>积分换元</span><span>输出反转</span></div>

## 原理与推导

展开后积分核为 \(x(-\tau)h(\tau-t)\)。令 \(v=-\tau\)，积分上下限互换与微分负号抵消，剩下 

\[
\int_{-\infty}^{\infty}x(v)h(-t-v)\,dv
\]

这正是把原输出的时间变量替换成负值。

## 结论与核对

选 D，\(y(-t)\)。同时反转两个输入不会使输出幅值额外变号。

---

电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一10 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-09/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-11/)
