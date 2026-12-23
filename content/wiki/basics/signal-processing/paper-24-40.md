{
  "title": "两级延迟的矩阵状态更新",
  "description": "西安邮电大学 2021 年 · 第六题(5a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入求和点 \(v=f+5x_2/6-x_1/6\)，顺次经过延迟器 \(x_2,x_1\)，写矩阵状态方程。

<div class="solve-flow" aria-label="推导顺序"><span>第二状态送第一</span><span>求和点送第二</span><span>拼成矩阵</span></div>

## 原理与推导

按 \(x=(x_1,x_2)^T\) 排列。下一拍 \(x_1\) 复制当前 \(x_2\)，下一拍 \(x_2\) 复制求和点。故

\[
x[k+1]=\begin{bmatrix}0&1\\-1/6&5/6\end{bmatrix}x[k]+\begin{bmatrix}0\\1\end{bmatrix}f[k].
\]

## 结论与核对

状态矩阵迹为 \(5/6\)，行列式 \(1/6\)，对应特征根二分之一和三分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-39/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-41/)
