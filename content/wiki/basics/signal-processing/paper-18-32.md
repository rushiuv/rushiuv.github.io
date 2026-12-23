{
  "title": "补零后同一下标对应什么频率",
  "description": "清华大学 2022 年 · 第二题第5小题(4b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原 200 点按 100 Hz 采得，补 200 个零后求 \(X_1[100]\) 的频率。

<div class="solve-flow" aria-label="推导顺序"><span>长度加倍</span><span>网格减半</span><span>下标一百变二十五赫兹</span></div>

## 原理与推导

新变换长度四百，实际采样率仍为一百。

\[
f_{100}=100\cdot100/400=25\ \mathrm{Hz}.
\]

## 结论与核对

它和原变换的 \(X[50]\) 处于同一频率，在相同未归一化约定下数值相等。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-31/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-33/)
