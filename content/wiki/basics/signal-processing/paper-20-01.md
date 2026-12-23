{
  "title": "抽样点被积分上限扫过",
  "description": "四川大学 2020 年 · 第一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\int_{-\infty}^t\sin(\pi\tau)\delta(2\tau-1)d\tau\)。

<div class="solve-flow" aria-label="推导顺序"><span>缩放冲激</span><span>取正弦峰值</span><span>积分成阶跃</span></div>

## 原理与推导

将冲激变为 \(\delta(\tau-1/2)/2\)，它在半秒处取到正弦峰值 1。上限扫过该点前没有面积，扫过后留下半个单位面积。

## 结论与核对

\[
\tfrac12u(t-1/2)
\]

跳变位置和高度碰巧相同，一个来自零点，一个来自尺度。

---

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-02/)
