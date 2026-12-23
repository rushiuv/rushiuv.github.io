{
  "title": "两秒采样有多少点",
  "description": "清华大学 2022 年 · 第二题第5小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续信号最高 40 Hz，以 100 Hz 采样两秒，求序列长度。

<div class="solve-flow" aria-label="推导顺序"><span>每秒百点</span><span>两秒窗口</span><span>下标零至一九九</span></div>

## 原理与推导

采样周期为 0.01 秒，按半开窗 \([0,2)\)，采样时刻为零、0.01、一直到 1.99 秒。

\[
N=f_sT=100\times2=200.
\]

## 结论与核对

共 200 点。若另行包含终点，会和下一段记录的起始样本重复。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-27/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-29/)
