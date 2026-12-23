{
  "title": "抽样函数的奈奎斯特采样率",
  "description": "中南大学 2021 年 · 第三题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sin(200\pi t)/(200\pi t)\) 的最低无混叠采样率。

<div class="solve-flow" aria-label="推导顺序"><span>半宽转成赫兹</span><span>加倍</span><span>五毫秒间隔</span></div>

## 原理与推导

对应矩形频谱半宽 \(200\pi\) rad/s。换算成周频率为一百赫兹。两个相邻频谱副本间隔至少等于矩形总宽。

\[
f_{s,\min}=2\frac{200\pi}{2\pi}=200\ \mathrm{Hz}
\]

## 结论与核对

对应采样周期五毫秒。区别最高信号频率一百赫兹和采样率二百赫兹。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-07b/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-09/)
