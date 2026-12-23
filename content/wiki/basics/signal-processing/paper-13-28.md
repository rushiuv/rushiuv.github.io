{
  "title": "从一阶有理式还原递推",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(4) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

取 \(k=1\)，系统 \(Y/X=(1-z^{-1}/4)/(1+z^{-1}/3)\)，写差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>交叉相乘</span><span>负幂变延迟</span><span>隔离当前输出</span></div>

## 原理与推导

先交叉相乘，使分母作用在输出、分子作用在输入。每个 \(z^{-1}\) 对应延迟一个样点。

\[
y[n]+\tfrac13y[n-1]=x[n]-\tfrac14x[n-1]
\]

## 结论与核对

直接计算时把上一拍输出项移到右边，系数为负三分之一。输入冲激的第二个响应值应为 \(-7/12\)。

---

华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(4) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-27/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-29/)
