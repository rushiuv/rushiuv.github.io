{
  "title": "矩形输入通过延迟一阶系统",
  "description": "中国石油大学 2021 年 · 第三题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y=\int_{-\infty}^t e^{-(t-\tau)}f(\tau-2)d\tau\)，输入在 \([-1,2]\) 为 1，其他为零。求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>输入后移</span><span>找重叠区间</span><span>指数上升</span><span>自由衰减</span></div>

## 原理与推导

延迟后积分变量只在 \([1,4]\) 内有效。上限不足 1 时输出为零。进入矩形后从 1 积到 \(t\)，输出按 \(1-e^{-(t-1)}\) 上升。超过 4 则固定从 1 积到 4，只剩衰减尾巴。

## 结论与核对

\[
y=(1-e^{-(t-1)})u(t-1)-(1-e^{-(t-4)})u(t-4)
\]

在 4 秒处连续，之后等于 \((1-e^{-3})e^{-(t-4)}\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-13/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-15/)
