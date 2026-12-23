{
  "title": "零号样值清除器的因果性",
  "description": "中国海洋大学 2021 年 · 第一题(2)（4）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

除零号输出固定为零外，系统输出等于当前输入。判断是否因果。

<div class="solve-flow" aria-label="推导顺序"><span>比较已有输入</span><span>同时门控</span><span>未来不起作用</span></div>

## 原理与推导

若两路输入直到当前下标 \(N\) 完全相同，则对任意 \(n\le N\)，两路输出要么都为零，要么等于这两路相同的输入。改变 \(N\) 后面的任意样点都不会改变已有输出。

## 结论与核对

因果。该系统的规则虽依赖绝对时间，却从不读取未来。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-02c/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-02e/)
