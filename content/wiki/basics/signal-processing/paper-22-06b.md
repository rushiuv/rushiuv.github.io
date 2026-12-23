{
  "title": "四倍展宽波形的采样间隔",
  "description": "武汉理工大学 2021 年 · 第一题第6小题(1)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f\) 的最高频率为一百赫兹，求 \(f(t/4)\) 的奈奎斯特采样间隔。

<div class="solve-flow" aria-label="推导顺序"><span>半宽二十五</span><span>每秒五十次</span><span>二十毫秒</span></div>

## 原理与推导

放慢四倍使频带上限降为二十五赫兹，最低采样率为每秒五十次。理论最大间隔是它的倒数。

\[
T_N=1/50\ \mathrm{s}=20\ \mathrm{ms}
\]

## 结论与核对

二十毫秒内，最高频率分量正好走完半周。实际采样通常选择更短的间隔。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-06/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-07/)
