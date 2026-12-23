{
  "title": "冲激与几何序列相减后的递推",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 二10 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(h[k]=\delta[k]-(1/4)^ku[k]\)，求差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>分别变换</span><span>通分消去常数</span><span>还原延迟</span></div>

## 原理与推导

单位样值变换为 1，右边几何序列变换为 \(1/(1-z^{-1}/4)\)。通分后常数项抵消，\(H=(-z^{-1}/4)/(1-z^{-1}/4)\)。

## 结论与核对

\[
y[k]-y[k-1]/4=-x[k-1]/4
\]

单位样值输入时首拍为零，与 \(h[0]=1-1\) 一致。

---

昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 二10 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-19/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-21/)
