{
  "title": "两倍展宽波形的采样间隔",
  "description": "武汉理工大学 2021 年 · 第一题第6小题(2)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f\) 最高频率一百赫兹，求 \(f(t/2)\) 的奈奎斯特采样间隔。

<div class="solve-flow" aria-label="推导顺序"><span>时间尺度减半</span><span>每秒一百次</span><span>十毫秒</span></div>

## 原理与推导

时间尺度变化后带宽为五十赫兹，最低采样率为每秒一百次。将一秒均分成一百个间隔。

\[
T_N=1/100\ \mathrm{s}=0.01\ \mathrm{s}
\]

## 结论与核对

结果为十毫秒。另一解法末行的零点一秒只对应十赫兹，会导致频谱重叠。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-07/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-08/)
