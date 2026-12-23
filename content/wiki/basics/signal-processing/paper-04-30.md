{
  "title": "三抽头平均器如何消掉三拍周期",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 28 页 · 原题 十 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实系数三抽头 FIR 的延时为零、一、二拍，要求直流增益一、角频率 \(2\pi/3\) 处响应零，求系数。

<div class="solve-flow" aria-label="推导顺序"><span>三相量闭合</span><span>三权相等</span><span>归一化</span></div>

## 原理与推导

设 \(q=e^{-j2\pi/3}\)。三个相量 \(1,q,q^2\) 在圆周上等距。由 \(a_0+a_1q+a_2q^2=0\) 的虚部得 \(a_1=a_2\)，实部得 \(a_0=(a_1+a_2)/2\)。

\[
a_0+a_1+a_2=1
\]

## 结论与核对

三个权重均为 \(1/3\)。一段完整周期的三个样点平均后交流项抵消，常数原样保留。

---

北京邮电大学 2021 · 信号与系统 · 题册第 28 页 · 原题 十 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-29/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-31/)
