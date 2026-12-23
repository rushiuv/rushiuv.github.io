{
  "title": "全波整流产生多少直流",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三3(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(x(t)=\cos t\)，输出 \(y(t)=|x(t)|\)，分别求直流分量。

<div class="solve-flow" aria-label="推导顺序"><span>翻起负半周期</span><span>取一段正峰</span><span>除以新周期</span></div>

## 原理与推导

输入正负半周相消，平均值为零。整流后以 \(\pi\) 为周期，选择余弦非负的一段即可积分。

\[
Y_0=\frac1\pi\int_{-\pi/2}^{\pi/2}\cos t\,dt=\frac2\pi
\]

## 结论与核对

输入直流零、输出直流 \(2/\pi\)。整流保留平方值，却改变波形平均值。

---

国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三3(1) · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-26/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-28/)
