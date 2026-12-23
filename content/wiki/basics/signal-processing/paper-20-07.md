{
  "title": "六拍余弦的平均功率",
  "description": "四川大学 2020 年 · 第一题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\cos(\pi n/3)\) 的平均功率。

<div class="solve-flow" aria-label="推导顺序"><span>列六个样值</span><span>平方求和</span><span>除以六</span></div>

## 原理与推导

一个周期有六拍，样值为 1、0.5、−0.5、−1、−0.5、0.5。功率按样值的模平方取周期平均，负号不会造成相消。

## 结论与核对

\[
P=(2+4/4)/6=1/2
\]

直接平均原样值会得到零，那是直流分量。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-06/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-08/)
