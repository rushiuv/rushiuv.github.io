{
  "title": "积分上限翻倍的系统有无记忆",
  "description": "中国海洋大学 2021 年 · 第一题(1)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y(t)=\int_{-\infty}^{2t}x(\tau)d\tau\)，判断是否无记忆。

<div class="solve-flow" aria-label="推导顺序"><span>同一当前值</span><span>过去面积不同</span><span>输出不同</span></div>

## 原理与推导

无记忆意味着当前输入相同就必须得到相同的当前输出。取观察时刻零，一路输入恒为零，另一路仅在 \([-2,-1]\) 为一。两路此刻取值相同，累积面积却不同。

\[
y_1(0)=0,\qquad y_2(0)=1
\]

## 结论与核对

系统有记忆。决定当前输出的还包括过去一段时间内的波形，即使它早已消失也会留下积分值。

---

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-01b/)
