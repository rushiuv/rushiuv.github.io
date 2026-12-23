{
  "title": "余弦的能量与平均功率",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(\cos t\) 的信号类型，求能量和平均功率。

<div class="solve-flow" aria-label="推导顺序"><span>先平方</span><span>一周期平均</span><span>全时间累加</span></div>

## 原理与推导

平方后 \(\cos^2t=(1+\cos2t)/2\)，一周期内余弦项积分为零，留下常数项。每一周期都增加同样的正能量，在整个时间轴累加会发散。

## 结论与核对

功率信号，\(E=\infty,P=1/2\)。汇编作答把平均功率写成零，混淆了信号均值与平方均值。

---

昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二4 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-13/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-15/)
