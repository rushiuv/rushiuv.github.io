{
  "title": "由微分方程分子读出输出矩阵",
  "description": "中国石油大学 2021 年 · 第七题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y'''+5y''+2y'+y=3f'-4f\)，已选 \(q'''+5q''+2q'+q=f\) 及 \(x=(q,q',q'')^\mathsf T\)，求输出方程。

<div class="solve-flow" aria-label="推导顺序"><span>辅助方程求导</span><span>线性组合</span><span>读取输出权重</span></div>

## 原理与推导

将辅助方程两边求导乘 3，再减去原辅助方程的四倍。左边变成相同微分算子作用于 \(3q'-4q\)，右边正是目标的 \(3f'-4f\)。

## 结论与核对

\[
y=\begin{bmatrix}-4&3&0\end{bmatrix}x,\quad D=0
\]

复核分子为 \(3s-4\)，第二项系数取正。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-25/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-27/)
