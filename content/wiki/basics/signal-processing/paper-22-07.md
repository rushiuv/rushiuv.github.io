{
  "title": "时间拉长两倍的采样率",
  "description": "武汉理工大学 2021 年 · 第一题第6小题(2)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f\) 最高频率一百赫兹，求 \(f(t/2)\) 的奈奎斯特采样率。

<div class="solve-flow" aria-label="推导顺序"><span>时间拉长两倍</span><span>半宽五十</span><span>采样率一百</span></div>

## 原理与推导

时间轴扩为两倍，频率轴缩为一半，最高频率为五十赫兹。双边谱总宽一百赫兹，故复制间隔至少为一百赫兹。

\[
f_{s,\min}=2(100/2)=100\ \mathrm{Hz}
\]

## 结论与核对

变慢的信号所需采样率会降低，不能将变量中的二直接乘在原采样率上。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-06b/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-07b/)
