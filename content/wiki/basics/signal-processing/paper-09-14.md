{
  "title": "两个错开的矩形卷积",
  "description": "广州大学 2021 年 · 第二题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(u(t)-u(t-1)\) 与 \(u(t+1)-u(t)\) 卷积的非零区间。

<div class="solve-flow" aria-label="推导顺序"><span>区间初遇</span><span>零时刻完全重叠</span><span>两端脱离</span></div>

## 原理与推导

第一个矩形要求 \(0<\tau<1\)，第二个翻移后要求 \(t<\tau<t+1\)。两个单位区间相交长度为

\[
s(t)=\max(1-|t|,0).
\]

## 结论与核对

非零区间为 \((-1,1)\)。在边界仅单点接触，积分仍为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-13/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-15/)
