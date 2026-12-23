{
  "title": "从极点虚部估计振荡次数",
  "description": "清华大学 2022 年 · 第一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

图示极点 \(-1\pm10j\)，虚轴上有零点 \(\pm10j\)，选因果响应的振荡波形。

<div class="solve-flow" aria-label="推导顺序"><span>实部定衰减</span><span>虚部定周期</span><span>两秒约三圈</span></div>

## 原理与推导

极点决定常规尾部为 \(Ae^{-t}\cos(10t+\phi)\)。在两秒内约完成 \(20/(2\pi)=3.18\) 个周期，包络衰减到起始的约 14%。

## 结论与核对

按周期和衰减选 E。同阶有理函数还可含原点直达冲激，选图只展示普通部分，不能据图认定没有直达项。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-01/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-03/)
