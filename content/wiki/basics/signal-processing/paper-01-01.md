{
  "title": "经典解为什么从零正时刻开始",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

LTI 系统在零时刻接入输入。用常系数微分方程的经典法求接入后的响应，确定齐次解系数时用哪个时刻的状态？

<div class="solve-flow" aria-label="推导顺序"><span>开关前储能</span><span>跨零积分</span><span>右侧初值</span><span>匹配通解</span></div>

## 原理与推导

零负记录开关动作前的储能。经典法在开关动作后的开区间求通解，要把右侧解延续到起点，所以匹配右极限。举例来说，若 \(y'+ay=\delta(t)\)，在零点两侧积分，有限的 \(ay\) 积分趋零，导数留下跳变量。

\[
y(0^+)-y(0^-)=1
\]

若此前静止，接入后的解是 \(e^{-at}\)，系数恰好等于跳变后的值。

## 结论与核对

选 A，取 \(0^+\)。普通有界激励下状态常连续，两侧数值碰巧相同。遇到冲激，要先由方程求跳变。

---

北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 1 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-02/)
