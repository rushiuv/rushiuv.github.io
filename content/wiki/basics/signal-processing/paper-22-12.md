{
  "title": "延迟相减的冲激响应",
  "description": "武汉理工大学 2021 年 · 第三题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(g(t)=e(t)-e(t-1)\)，求单位冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>单位冲激</span><span>延迟一秒</span><span>直通减延迟</span></div>

## 原理与推导

令输入为 \(\delta(t)\)，直通支路在原点产生单位冲激，减法器使延迟一秒的脉冲变成负权重。

\[
h(t)=\delta(t)-\delta(t-1)
\]

## 结论与核对

总面积零，因此输入恒定时两路会完全抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-11/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-13/)
