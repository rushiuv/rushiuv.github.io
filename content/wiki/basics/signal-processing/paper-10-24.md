{
  "title": "反折压缩同时作用于冲激",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三1(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x\) 在负六至零由三线性降到零，另有 \(2\delta(t-3)\)，其余为零。画 \(x(3-3t)\)。

![反折压缩同时作用于冲激](/images/signal819/papers/paper-10-24.svg)

<div class="solve-flow" aria-label="推导顺序"><span>原点冲激</span><span>一秒起升</span><span>三秒跌落</span></div>

## 原理与推导

解 \(-6\le3-3t\le0\) 得 \(1\le t\le3\)。直线变为 \(1.5(t-1)\)。冲激则变为 \(2\delta(-3t)\)，必须把面积除以三。

\[
x(3-3t)=\tfrac32(t-1)[u(t-1)-u(t-3)]+\tfrac23\delta(t)
\]

## 结论与核对

原点画权重三分之二的向上箭头，一到三秒画从零升到三的线段，随后跌回零。

---

国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三1(2) · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-23/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-25/)
