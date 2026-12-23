{
  "title": "时间拉长两倍的采样间隔",
  "description": "武汉理工大学 2021 年 · 第一题第6小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f\) 最高频率一百赫兹，求 \(f(t/2)\) 的奈奎斯特采样率与间隔。

<div class="solve-flow" aria-label="推导顺序"><span>拉长两倍</span><span>五十赫兹</span><span>十毫秒</span></div>

## 原理与推导

时间轴扩为两倍，频率轴缩为一半，最高频率仅五十赫兹。双边谱总宽一百赫兹，故复制间隔至少为一百赫兹。

\[
f_s=100\ \mathrm{Hz},\quad T_s=0.01\ \mathrm{s}
\]

## 结论与核对

十毫秒。另一解法末行的零点一秒对应十赫兹，与其采样率相差十倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-06/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-08/)
