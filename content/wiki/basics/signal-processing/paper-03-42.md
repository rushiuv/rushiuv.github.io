{
  "title": "从线性和时不变性推出卷积",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四3(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续时间 LTI 系统的单位冲激响应为 \(h(t)\)。从时域说明输入 \(x(t)\) 与零状态输出的关系。

<div class="solve-flow" aria-label="推导顺序"><span>冲激分解</span><span>平移响应</span><span>线性叠加</span></div>

## 原理与推导

将输入写成移位冲激的加权积分。时不变性保证 \(\delta(t-\tau)\) 的响应为 \(h(t-\tau)\)，线性使每份权重原封不动保留，满足交换条件时将所有响应相加。

\[
y(t)=\int_{-\infty}^{\infty}x(\tau)h(t-\tau)d\tau.
\]

## 结论与核对

这就是 \(x*h\)。若系统因果，晚于 \(t\) 的输入不参与当前输出。非零初态产生的自由响应还应单独加入。

---

北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四3(2) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-41/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)
