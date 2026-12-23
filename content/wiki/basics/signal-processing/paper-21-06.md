{
  "title": "时间重排不增加最大幅度",
  "description": "天津大学 2021 年 · 第一题第2小题(1d)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

检验 \(r(t)=e(-t)\) 的 BIBO 稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>输入有界</span><span>时间镜像</span><span>同一上界</span></div>

## 原理与推导

若任意时间 \(|e(t)|\le M\)，用 \(-t\) 替代也仍是实轴一点，故 \(|r(t)|\le M\)。反射只改变出现顺序。

## 结论与核对

稳定。非因果并不意味着有界信号会被放大到无界。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-05/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-07/)
