{
  "title": "非周期加周期能否反而周期",
  "description": "清华大学 2022 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断非周期信号加周期信号的和一定非周期。

<div class="solve-flow" aria-label="推导顺序"><span>无理频率比</span><span>消去一项</span><span>周期重现</span></div>

## 原理与推导

取 \(x=\sin t+\sin(\pi t)\)，两个角频率之比为无理数，和没有共同周期。再加周期信号 \(-\sin(\pi t)\)，第二项恰好相消。

## 结论与核对

选 B，断言错误。剩下的 \(\sin t\) 以 \(2\pi\) 为周期，已构成反例。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-03/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-05/)
