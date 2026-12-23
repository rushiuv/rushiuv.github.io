{
  "title": "从阶跃响应得到斜坡响应",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续 LTI 系统对 \(u(t)\) 的零状态响应为 \(y_1(t)\)，求输入 \(tu(t)\) 的零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃累积</span><span>卷积结合</span><span>响应累积</span></div>

## 原理与推导

斜坡是阶跃从负无穷至当前的积分，即 \(u*u\)。利用卷积结合律，先让系统处理一个阶跃，再与另一个阶跃卷积。

\[
y_2(t)=\int_{-\infty}^{t}y_1(v)dv.
\]

## 结论与核对

若系统因果，正时间内可从零积分。未说明因果时应保留负无穷下限。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二8 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-16/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-18/)
