{
  "title": "有限能量与正平均功率互斥",
  "description": "长安大学 2021 年 · 第三题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

为什么一个信号不能同时属于能量信号和功率信号？

<div class="solve-flow" aria-label="推导顺序"><span>窗口能量有界</span><span>时长趋无穷</span><span>平均功率为零</span></div>

## 原理与推导

有限能量 \(E\) 是任意时间窗内能量的上界。用越来越长的时长 \(T\) 去除，平均值满足 \(0\le P_T\le E/T\)，所以极限为零。

## 结论与核对

功率信号要求有限且严格正的平均功率，因而不可能有有限能量。无须假定功率信号一定周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-24/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-26/)
