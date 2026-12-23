{
  "title": "用三个积分器写矩阵状态方程",
  "description": "中国石油大学 2021 年 · 第七题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y'''+5y''+2y'+y=3f'-4f\)，求一种矩阵状态方程。

<div class="solve-flow" aria-label="推导顺序"><span>分离分母</span><span>选连续导数</span><span>解出最高阶</span><span>组装矩阵</span></div>

## 原理与推导

引入辅助量 \(q\) 满足 \(q'''+5q''+2q'+q=f\)，取 \(x=(q,q',q'')^\mathsf T\)。这样输入无须求导，前两行由积分链决定，第三行将最高阶导数单独写出。

## 结论与核对

\[
\dot x=\begin{bmatrix}0&1&0\\0&0&1\\-1&-2&-5\end{bmatrix}x+\begin{bmatrix}0\\0\\1\end{bmatrix}f
\]

末行三项均为负，特别注意中间系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-24/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-26/)
