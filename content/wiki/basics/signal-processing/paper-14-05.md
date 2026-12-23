{
  "title": "离散冲激累加的上下限",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 65 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较累加冲激到 \(k\)、阶跃一阶差分、全时冲激总和及重复无限累加的四条关系，选出错误项。

<div class="solve-flow" aria-label="推导顺序"><span>找非零点</span><span>比较求和边界</span><span>区分常数和阶跃</span></div>

## 原理与推导

单位样值只在索引 0 处为 1。累加到当前拍，得到 \(u[k]\)。阶跃与上一拍相减恢复冲激。对所有整数求和恒为 1，与 \(k\) 无关。

## 结论与核对

选 D。要得到阶跃，求和上限必须随当前拍变化，不能恒取正无穷。

---

昆明理工大学 2021 · 信号与系统 · 题册第 65 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-04/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-06/)
