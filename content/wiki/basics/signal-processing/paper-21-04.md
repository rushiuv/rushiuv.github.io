{
  "title": "反转与平移不交换",
  "description": "天津大学 2021 年 · 第一题第2小题(1b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(r(t)=e(-t)\) 的时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>先延迟后反转</span><span>位置为负</span><span>交换顺序为正</span></div>

## 原理与推导

先延迟输入再反转，得到 \(e(-t-a)\)。先反转再延迟，得到 \(e(-t+a)\)。任意非零延迟取一个不具该周期的信号，二者就可能不同。

## 结论与核对

时变。例如位于原点的脉冲先延迟再反转会落在负侧，反过来则落在正侧。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-03/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-05/)
