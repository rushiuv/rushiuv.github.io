{
  "title": "滑动平均的窗口端点",
  "description": "中国石油大学 2021 年 · 第八题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输出取当前及之前共 \(M\) 个样值的平均，写出差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>定位窗口</span><span>等权相加</span><span>除样本数</span></div>

## 原理与推导

从当前 \(f[k]\) 向前数，最后一个是 \(f[k-M+1]\)。两端都计入，正好有 \(M\) 项，每项都占 \(1/M\)。

## 结论与核对

\[
y[k]=\frac1M\sum_{r=0}^{M-1}f[k-r]
\]

相邻两窗相减还得到 \(y[k]-y[k-1]=(f[k]-f[k-M])/M\)，只添加最新值并移走最老值。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-26/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-28/)
