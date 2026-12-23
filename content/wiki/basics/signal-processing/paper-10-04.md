{
  "title": "冲激缩放与积分限",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 47 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

辨析 \(\delta(2t-2)\) 的落点、\([-1,1]\) 内的 \(\delta(t-2)\)、全轴的 \(2\delta(t-2)\) 面积和 \(e^{-2t}\delta(t-2)\) 权重。

<div class="solve-flow" aria-label="推导顺序"><span>解落点</span><span>检查范围</span><span>读取权重</span></div>

## 原理与推导

冲激落点由括号为零确定，因此第一项是 \(\delta(t-1)/2\)。第二项落点在区间外，积分为零。最后一项指数取 \(t=2\)，给出 \(e^{-4}\)。

\[
\int_{-\infty}^{\infty}2\delta(t-2)dt=2
\]

## 结论与核对

选 C。时移只改位置，冲激前的常数才决定面积。

---

国防科技大学 2021 · 信号与系统 · 题册第 47 页 · 原题 一4 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-03/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-05/)
