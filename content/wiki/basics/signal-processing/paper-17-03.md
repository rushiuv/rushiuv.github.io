{
  "title": "冲激乘积与半轴积分",
  "description": "南京大学 2021 年 · 第一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

令 \(a(t)=2\cos t+3t\)，求 \(a(t)\delta(t+\pi/3)+\int_0^\infty a(t)\delta(t+\pi/3)\,dt\)。

<div class="solve-flow" aria-label="推导顺序"><span>找支集</span><span>半轴积分清零</span><span>保留乘积</span></div>

## 原理与推导

两处冲激都在负时间 \(-\pi/3\)。第二项积分区间不含这个位置，所以为零。第一项仍是分布，系数等于 \(a(-\pi/3)=1-\pi\)。

## 结论与核对

\[
(1-\pi)\delta(t+\pi/3)
\]

没有被积分的那一项仍需保留冲激符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-02/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-04/)
