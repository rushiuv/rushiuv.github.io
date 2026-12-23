{
  "title": "阶梯频谱的能量",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 11 页 · 原题 22(a1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实偶频谱在 \(|\omega|<1/2\) 高 \(\sqrt\pi/2\)，在 \(1/2<|\omega|<1\) 高 \(\sqrt\pi\)，其余为零。求时域总能量。

![阶梯频谱的能量](/images/signal819/papers/paper-01-26.svg)

<div class="solve-flow" aria-label="推导顺序"><span>内段平方</span><span>外段平方</span><span>按带宽求和</span><span>除以二π</span></div>

## 原理与推导

帕塞瓦尔等式把时域能量换成谱的模平方积分。内段总宽 1，左右两段合计也宽 1。先把高度平方再乘宽度，内段就只剩外段贡献的四分之一。

\[
E=\frac{\pi/4+\pi}{2\pi}=\frac58
\]

## 结论与核对

结果在 1/2 与 1 之间。若直接把两级高度相加，算到的是频谱面积，无法代表能量。

---

北京工业大学 2021 · 信号与系统 · 题册第 11 页 · 原题 22(a1) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-25/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-27/)
