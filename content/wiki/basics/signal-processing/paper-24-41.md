{
  "title": "输出矩阵的直通系数",
  "description": "西安邮电大学 2021 年 · 第六题(5b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统内部 \(v=f+5x_2/6-x_1/6\)，输出 \(y=5v-x_2\)。按状态 \(x=(x_1,x_2)^T\) 写输出方程。

<div class="solve-flow" aria-label="推导顺序"><span>代入求和点</span><span>合并两状态</span><span>保留直接项</span></div>

## 原理与推导

代入求和点，第二状态系数为 \(25/6-1=19/6\)，第一状态系数为\(-5/6\)。当前输入未经延时到达。

## 结论与核对

\[
y[k]=\begin{bmatrix}-5/6&19/6\end{bmatrix}x[k]+5f[k].
\]

 状态全零时仍有五倍直达输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-40/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)
