{
  "title": "根式函数被缩放冲激抽样",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\int_{-\infty}^{\infty}\sqrt{t^2+4t-1}\,\delta(2t-2)\,dt\)。

<div class="solve-flow" aria-label="推导顺序"><span>定位一点</span><span>缩放权重</span><span>代入根式</span></div>

## 原理与推导

冲激的支集只有 \(t=1\)。该点附近根式有定义且连续，远离此点的函数值对抽样无影响。按尺度性质 \(\delta(2t-2)=\delta(t-1)/2\)。

## 结论与核对

选 B，

\[
\tfrac12\sqrt{1+4-1}=1
\]

直接代入而忽略冲激压缩会误算成 2。

---

电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一7 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-06/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-08/)
