{
  "title": "瞬时乘法的因果性",
  "description": "天津大学 2021 年 · 第一题第2小题(2c)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(r(t)=e(t)\cos t\) 的因果性。

<div class="solve-flow" aria-label="推导顺序"><span>当前值</span><span>当前乘数</span><span>当前输出</span></div>

## 原理与推导

余弦系数由当前时钟给定，计算时只需当前输入样本。两个直到当前相同的输入必定给出相同的当前输出。

## 结论与核对

因果且无记忆。时变与是否利用未来输入是两个独立条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-08/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-10/)
