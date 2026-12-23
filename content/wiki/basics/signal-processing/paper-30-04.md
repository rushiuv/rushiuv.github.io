{
  "title": "平方后采样率增加多少",
  "description": "中国石油大学 2021 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号的频谱在 \(|\omega|\le600\pi\) 为 1，外部为零。对 \(f^2(t)\) 均匀采样，求奈奎斯特频率。

<div class="solve-flow" aria-label="推导顺序"><span>弧度换赫兹</span><span>两矩形卷积</span><span>频谱副本刚好相接</span></div>

## 原理与推导

原信号最高频率为 \(600\pi/(2\pi)=300\) Hz。时域平方在频域对应两个矩形谱卷积，支撑区间端点相加，得到顶点在零频、边缘在正负 600 Hz 的三角谱。

## 结论与核对

\[
f_{s,\min}=2\times600=1200\ \mathrm{Hz}
\]

先按乘积扩大带宽，再按无混叠要求加倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-03/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-05/)
