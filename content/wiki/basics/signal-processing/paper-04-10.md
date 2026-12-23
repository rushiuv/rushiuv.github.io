{
  "title": "一阶差分改变幅度和相位",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 一10 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(h[n]=\delta[n]-\delta[n-1]\)，输入 \(1+2\sin(\pi n/2)\)，求稳态响应。

<div class="solve-flow" aria-label="推导顺序"><span>去掉直流</span><span>计算复增益</span><span>正弦超前</span></div>

## 原理与推导

当前值减去上一个样点，任何常数都会抵消。正弦对应的复增益为 \(1-e^{-j\pi/2}=1+j\)，模为 \(\sqrt2\)，相位为 \(\pi/4\)。

\[
y[n]=2\sqrt2\sin(\pi n/2+\pi/4)
\]

## 结论与核对

代入零号点得二，与 \(x[0]-x[-1]\) 一致。差分还使正弦相位超前。

---

北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 一10 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-09/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-11/)
