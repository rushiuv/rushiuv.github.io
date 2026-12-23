{
  "title": "四伏切到二伏的过渡",
  "description": "天津大学 2021 年 · 第一题第5小题(2③)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

一欧一亨回路稳态从四伏切到二伏，求换路后电流。

<div class="solve-flow" aria-label="推导顺序"><span>初值四</span><span>终值二</span><span>差额指数衰减</span></div>

## 原理与推导

初值四安，新电源维持的终值二安。单边变换得 \((s+1)I=2/s+4\)，故 \(I=2/s+2/(s+1)\)。

## 结论与核对

\[
i=2+2e^{-t},\quad t\ge0.
\]

 只有初值和终值之差随时间衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-22/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-24/)
