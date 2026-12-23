{
  "title": "原序列第一百号频点",
  "description": "清华大学 2022 年 · 第二题第5小题(4a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

采样率 100 Hz，长度 200，求 \(X[100]\) 的物理频率。

<div class="solve-flow" aria-label="推导顺序"><span>频率间距半赫兹</span><span>下标乘一百</span><span>奈奎斯特点</span></div>

## 原理与推导

网格间距为 \(100/200=0.5\) Hz。从下标零起，第一百号对应 \(100\times0.5=50\) Hz。

## 结论与核对

答案 50 Hz，位于数字频率 \(\pi\)。正负五十在该采样率下等价，该频点存在不代表原信号含这一分量。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-30/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-32/)
