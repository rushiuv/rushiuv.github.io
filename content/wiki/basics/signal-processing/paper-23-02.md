{
  "title": "冲激导数为什么引入负号",
  "description": "西安理工大学 2020 年 · 第1题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\int_{-5}^5(t^2-2t+3)\delta'(t-2)dt\)。

<div class="solve-flow" aria-label="推导顺序"><span>支集在内部</span><span>分部积分</span><span>导数取负</span><span>抽样</span></div>

## 原理与推导

冲激位于区间内部。分部积分时端点处没有冲激，边界项为零。于是导数转移到多项式上并附加负号，再用冲激抽样。

## 结论与核对

\[
-\int_{-5}^5(2t-2)\delta(t-2)dt=-2
\]

直接将多项式在 2 的值代入，只适用于没有求导的冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-01/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-03/)
