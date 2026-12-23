{
  "title": "零初态接入二伏",
  "description": "天津大学 2021 年 · 第一题第5小题(2①)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

一欧一亨串联回路，稳态从零伏切到二伏，单边拉氏求电流。

<div class="solve-flow" aria-label="推导顺序"><span>初值零</span><span>正阶跃</span><span>趋向二安</span></div>

## 原理与推导

初值为零，变换 \(i'+i=2\) 得 \((s+1)I=2/s\)。部分分式为 \(2/s-2/(s+1)\)。

## 结论与核对

\[
i=2(1-e^{-t}),\quad t\ge0.
\]

 从零开始以一秒时间常数趋向二安。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-20/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-22/)
