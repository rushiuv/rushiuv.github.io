{
  "title": "相同指数卷积为何多出时间因子",
  "description": "长安大学 2021 年 · 第四题第2小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

上路将 \(f=e^{-t}u(t)\) 依次送过 \(\delta(t)-\delta(t-1)\) 和 \(e^{-t}u(t)\)，下路积分再过零系统，两路相减。求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>消去下路</span><span>指数自卷积</span><span>延迟相减</span></div>

## 原理与推导

下路输出恒零。上路利用卷积交换律先让两个相同指数卷积，在 \(0\le\tau\le t\) 中乘积恒为 \(e^{-t}\)，积分长度为 \(t\)。记 \(q(t)=te^{-t}u(t)\)，冲激对再取一次延迟差。

## 结论与核对

\[
y(t)=q(t)-q(t-1)
\]

延迟作用于整个函数，包括时间因子和阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-29/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-31/)
