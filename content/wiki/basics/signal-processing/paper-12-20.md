{
  "title": "带指数权重的脉冲累加",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 二9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

计算 \(\sum_{i=-\infty}^n 2^i\delta[i-2]\)。

<div class="solve-flow" aria-label="推导顺序"><span>二拍前为零</span><span>二拍加入四</span><span>此后保持</span></div>

## 原理与推导

只有 \(i=2\) 的项能留下来，且该项权重为四。上限尚未到二时贡献全为零，到二后一直保留同一项。

## 结论与核对

\[
y[n]=4u[n-2].
\]

 权重来自冲激所在的下标，不能写成随上限继续增长的 \(2^n\)。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 二9 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-19/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-21/)
