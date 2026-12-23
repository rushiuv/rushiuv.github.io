{
  "title": "调制器有无时不变性",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 47 页 · 原题 一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y=2\cos(3t+\pi/4)x(t)\) 的线性和时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>检验叠加</span><span>比较两种时移</span><span>线性时变</span></div>

## 原理与推导

令乘子为 \(m(t)\)。对任意加权输入，\(m(ax_1+bx_2)=amx_1+bmx_2\)，满足叠加性。但推迟输入只改变 \(x\)，推迟输出则同时改变 \(m\) 与 \(x\)。

\[
m(t)x(t-d)\ne m(t-d)x(t-d)
\]

## 结论与核对

选 B，线性时变。哪怕乘子有周期，也不能保证任意延迟均可交换。

---

国防科技大学 2021 · 信号与系统 · 题册第 47 页 · 原题 一1 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-02/)
