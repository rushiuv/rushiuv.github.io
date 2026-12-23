{
  "title": "周期五秒的冲激列谱",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 一10 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sum_{n\in\mathbb Z}\delta(t-5n)\) 的角频率谱。

<div class="solve-flow" aria-label="推导顺序"><span>每周期一冲激</span><span>等强度系数</span><span>等间距谱线</span></div>

## 原理与推导

每周期一个单位面积冲激，各级数系数在原点抽取指数后都为 \(1/5\)，基频为 \(2\pi/5\)。每个复指数变换后附带 \(2\pi\) 倍冲激。

## 结论与核对

选 A，

\[
X=\frac{2\pi}5\sum_{k\in\mathbb Z}\delta(\omega-2\pi k/5).
\]

 周期越长，谱线间距越小。

---

华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 一10 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-09/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-11/)
