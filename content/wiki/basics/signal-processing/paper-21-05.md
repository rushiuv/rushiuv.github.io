{
  "title": "负时间的输出引用未来",
  "description": "天津大学 2021 年 · 第一题第2小题(1c)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判定全时间轴上 \(r(t)=e(-t)\) 的因果性。

<div class="solve-flow" aria-label="推导顺序"><span>当前负一</span><span>需要正一输入</span><span>引用未来</span></div>

## 原理与推导

因果要求任意时刻都不能引用未来。取 \(t=-1\)，有 \(r(-1)=e(1)\)，这个输入比当前晚两秒。

## 结论与核对

非因果。只检查正时间会忽略这个反例。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-04/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-06/)
