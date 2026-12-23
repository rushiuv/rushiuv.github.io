{
  "title": "四安储能电流的自由衰减",
  "description": "天津大学 2021 年 · 第一题第5小题(2②)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

一欧一亨串联回路稳态从四伏切换至零伏，求电流。

<div class="solve-flow" aria-label="推导顺序"><span>初值四安</span><span>切断激励</span><span>指数趋零</span></div>

## 原理与推导

换路前电流四安，之后没有外加电压。单边变换导数得 \(sI-4\)，所以 \((s+1)I=4\)。

## 结论与核对

\[
i=4e^{-t},\quad t\ge0.
\]

 能量在电阻中消耗，最终电流归零。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-21/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-23/)
