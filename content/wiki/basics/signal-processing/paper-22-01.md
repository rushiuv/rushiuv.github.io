{
  "title": "冲激反折后保留多少面积",
  "description": "武汉理工大学 2021 年 · 第一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \([1-2t^2+\sin(\pi t/3)]\delta(1-2t)\) 的全轴积分。

<div class="solve-flow" aria-label="推导顺序"><span>解出半秒</span><span>权重减半</span><span>代入函数</span></div>

## 原理与推导

冲激发生在 \(t=1/2\)。括号对时间的斜率为负二，缩放规律取绝对值，故冲激权重减半。

\[
I=\tfrac12[1-2(1/2)^2+\sin(\pi/6)]=\tfrac12
\]

## 结论与核对

取样乘子正好为一，负斜率只改变时间方向，不会带来负面积。

---

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-02/)
