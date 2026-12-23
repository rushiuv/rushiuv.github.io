{
  "title": "冲激响应卷积的适用范围",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 47 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续 LTI 系统中输入与冲激响应卷积，对应零输入、零状态、自然还是强迫响应？

<div class="solve-flow" aria-label="推导顺序"><span>输入分解</span><span>响应叠加</span><span>零状态输出</span></div>

## 原理与推导

把输入分成各时刻带权重的冲激。时不变性使每个冲激都产生同一响应的平移，线性使这些贡献可以累加。

\[
y_{zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

## 结论与核对

选 B，零状态响应。初始储能引起的零输入响应还要另加，卷积中也可能含启动暂态。

---

国防科技大学 2021 · 信号与系统 · 题册第 47 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-01/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-03/)
