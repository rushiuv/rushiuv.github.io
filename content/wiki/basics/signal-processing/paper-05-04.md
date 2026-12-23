{
  "title": "右边几何序列卷积延迟阶跃",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((1/2)^nu[n]\) 与 \(\sum_{k=-\infty}^{n-2}\delta[k]\) 的卷积。

<div class="solve-flow" aria-label="推导顺序"><span>冲激累加</span><span>求重叠区</span><span>有限几何和</span></div>

## 原理与推导

累加冲激等于 \(u[n-2]\)。设卷积中的几何序列索引为 \(k\)，必须同时满足 \(k\ge0\) 和 \(k\le n-2\)。所以从第 2 拍起才有重叠，且一共 \(n-1\) 项。

## 结论与核对

选 B，

\[
2[1-(1/2)^{n-1}]u[n-2]
\]

代入 2 得首值 1，最后趋于无穷几何和 2。

---

电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一4 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-03/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-05/)
