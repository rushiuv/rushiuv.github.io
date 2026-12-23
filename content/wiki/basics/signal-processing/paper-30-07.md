{
  "title": "阶跃响应求导时会不会漏冲激",
  "description": "中国石油大学 2021 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续 LTI 系统的阶跃响应为 \(g=2(1-e^{-2t})u(t)\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>输入求导</span><span>响应求导</span><span>排查跳变</span><span>积分复核</span></div>

## 原理与推导

单位阶跃的导数是单位冲激，所以冲激响应等于阶跃响应的导数。乘积求导包含平滑部分和跳变项，本题括号在零点恰为零，因此乘 \(\delta(t)\) 的项消失。

## 结论与核对

\[
h=4e^{-2t}u(t)
\]

全轴积分为 2，等于阶跃响应最后稳定的高度。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-06/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-08/)
