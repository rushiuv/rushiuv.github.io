{
  "title": "抽样函数平方使带宽加倍",
  "description": "东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

设 \(\mathrm{Sa}(v)=\sin v/v\)，求 \(\mathrm{Sa}(50t)+\mathrm{Sa}^2(60t)\) 的奈奎斯特采样频率。

<div class="solve-flow" aria-label="推导顺序"><span>矩形自卷积</span><span>三角谱展宽</span><span>换算赫兹</span></div>

## 原理与推导

第一项是角频率截止于 50 的矩形谱。第二项是两个截止于 60 的矩形谱卷积，非零区的边界相加到 120。两项相加取较宽者。

\[
f_s=2\frac{120}{2\pi}=\frac{120}{\pi}\ \mathrm{Hz}.
\]

## 结论与核对

选 C。时间平方导致卷积，不能把第二项仍按 60 rad/s 处理。

---

东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二4 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-08/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-10/)
