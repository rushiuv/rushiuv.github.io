{
  "title": "负斜率冲激的尺度因子",
  "description": "西南交通大学 2021 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\int_{\mathbb R}\sin(3\pi t/2)u(t+2)\delta((1-t)/2)dt\)。

<div class="solve-flow" aria-label="推导顺序"><span>定位一秒</span><span>取绝对尺度</span><span>乘正弦值</span></div>

## 原理与推导

冲激位于 1，尺度取导数绝对值的倒数，所以等于 \(2\delta(t-1)\)。此处阶跃已接通，正弦值为 −1。

## 结论与核对

选 A，积分为 −2。负号来自正弦值，冲激本身不会因横轴反向而反号。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-02/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-04/)
