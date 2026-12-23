{
  "title": "删除一个样值的幅度上界",
  "description": "中国海洋大学 2021 年 · 第一题(2)（5）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y[n]=(1-\delta[n])x[n]\)，判断 BIBO 稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>有界输入</span><span>门控不放大</span><span>输出同界</span></div>

## 原理与推导

门控系数只可能取零或一。设所有输入样值的绝对值都不超过 \(M\)，则每个下标上都有

\[
|y[n]|=|1-\delta[n]|\cdot |x[n]|\le M
\]

## 结论与核对

系统稳定。该上界与时间无关，任何一个非零下标都可以达到与输入相同的幅度。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-02d/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-03/)
