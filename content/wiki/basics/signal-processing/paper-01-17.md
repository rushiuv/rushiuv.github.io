{
  "title": "一阶系统的冲激响应",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 16(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

稳定系统满足 \(y'+ay=x\)，其中 \(a>0\)。求冲激响应。

![一阶系统的冲激响应](/images/signal819/papers/paper-01-17.svg)

<div class="solve-flow" aria-label="推导顺序"><span>排除左侧增长</span><span>冲激造成跳变</span><span>右侧自由衰减</span></div>

## 原理与推导

令输入为单位冲激。除零点外只有齐次解 \(Ce^{-at}\)。负时间若保留这一项，向过去延伸会无限增长，违背稳定性。跨零点积分得到跳跃量为一，因此右侧系数为 1。

\[
h(t)=e^{-at}u(t)
\]

## 结论与核对

积分面积为 \(1/a\)，与频响在零频率的值相符。时间常数 \(1/a\) 表示衰减至初值约 37% 的时间。

---

北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 16(2) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-16/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-18/)
