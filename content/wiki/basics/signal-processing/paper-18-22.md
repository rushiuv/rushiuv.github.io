{
  "title": "直流谱值等于两个半波面积",
  "description": "清华大学 2022 年 · 第二题第3小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个正余弦半波各宽二高一，中心零与二。求 \(F(0)\)。

<div class="solve-flow" aria-label="推导顺序"><span>取零频</span><span>计算单瓣面积</span><span>加倍</span></div>

## 原理与推导

零频点变换核为一，平移不影响面积。单瓣 \(g=\cos(\pi t/2)\) 在负一至一的积分为 \(4/\pi\)。

## 结论与核对

\[
F(0)=2\int_{-1}^1\cos(\pi t/2)dt=8/\pi.
\]

 与全频谱积分不同，此处应累加两瓣。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-21/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-23/)
