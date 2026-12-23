{
  "title": "负底数的左右序列变换",
  "description": "西安邮电大学 2021 年 · 第一题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(-6(-1/3)^ku[k]-9(-1/2)^ku[-k-1]\) 的双边 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>右序列外域</span><span>左序列内域</span><span>通分保留交集</span></div>

## 原理与推导

右项对应 \(-6z/(z+1/3)\)，要求 \(|z|>1/3\)。左序列反号后给 \(9z/(z+1/2)\)，要求 \(|z|<1/2\)。通分后一次项恰好相消。

## 结论与核对

\[
F=\frac{3z^2}{(z+1/3)(z+1/2)},\quad1/3<|z|<1/2.
\]

 两端都是开边界。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-09/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-11/)
