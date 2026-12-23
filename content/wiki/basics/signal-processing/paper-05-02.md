{
  "title": "一阶低通怎样改写余弦相位",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统冲激响应为 \(e^{-t}u(t)\)，全时输入为 \(\cos(t+20^\circ)\)，求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>识别频率</span><span>读取幅相</span><span>叠加初相</span></div>

## 原理与推导

绝对可积的冲激响应允许逐频率计算。积分得 \(H(j\omega)=1/(1+j\omega)\)。输入角频率为 1，此处模为 \(1/\sqrt2\)，相位为负 45°。输入初相要与系统相位相加。

## 结论与核对

选 A，

\[
y(t)=\cos(t-25^\circ)/\sqrt2
\]

若输入从零时刻才接通，还需计入暂态，本题未乘阶跃。

---

电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-01/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-03/)
