{
  "title": "传递函数怎样映射到四个系数",
  "description": "中国石油大学 2021 年 · 第六题(1b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(H=z^2/[(z-1/2)(z-1/4)]\)，求 \(y[k]+ay[k-1]+by[k-2]=f[k]+cf[k-1]+df[k-2]\) 的全部系数。

<div class="solve-flow" aria-label="推导顺序"><span>展开分母</span><span>改写为延时</span><span>逐项比对</span></div>

## 原理与推导

展开分母为 \(z^2-3z/4+1/8\)，分子分母同除以 \(z^2\)。现在每个 \(z^{-1}\) 恰好代表一拍延时，把分母乘输出、分子乘输入即可逐项比对。

## 结论与核对

\[
a=-3/4,\quad b=1/8,\quad c=d=0
\]

题面反馈项在等式左侧，读系数时无须变号。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-20/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-22/)
