{
  "title": "三个离散余弦的基本周期",
  "description": "西安邮电大学 2021 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(4\cos(2\pi k/5)+2\cos(\pi k/2)+3\cos(2\pi k/3)\) 的周期。

<div class="solve-flow" aria-label="推导顺序"><span>分量周期五四三</span><span>同步回相</span><span>六十拍</span></div>

## 原理与推导

每拍分别前进一圈的五分之一、四分之一和三分之一。三组频率互异且无抵消，需同时转完整圈，故周期取五、四、三的最小公倍数。

## 结论与核对

\[
N=60.
\]

 离散周期必须是正整数，题中所写四分之三不能作为序列周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-03/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-05/)
