{
  "title": "两级延迟的矩阵状态更新",
  "description": "西安邮电大学 2021 · 第六题(5a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(5a)

某 LTI 离散系统的系统框图如图所示。

（1）求该系统的系统函数 \(H(z)\)。

（2）求该系统的单位序列响应 \(h(k)\)。

（3）求该系统的单位阶跃响应 \(g(k)\)。

（4）写出该系统的后向差分方程。

（5）状态变量设置如图 3 所示，写出该系统矩阵形式的状态方程和输出方程。

![题图](/images/signal819/diagrams/24-36.svg)

**本题各问**　[二阶延迟结构的系统函数](/wiki/basics/signal-processing/paper-24-36/)　·　[单位序列响应的两种衰减率](/wiki/basics/signal-processing/paper-24-37/)　·　[阶跃响应要累计到当前拍](/wiki/basics/signal-processing/paper-24-38/)　·　[写出后向差分方程](/wiki/basics/signal-processing/paper-24-39/)　·　**两级延迟的矩阵状态更新**　·　[输出矩阵的直通系数](/wiki/basics/signal-processing/paper-24-41/)

## 解题过程

**本问**　两级延迟的矩阵状态更新

输入求和点 \(v=f+5x_2/6-x_1/6\)，顺次经过延迟器 \(x_2,x_1\)，写矩阵状态方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　按 \(x=(x_1,x_2)^T\) 排列。

**第 3 步**　下一拍 \(x_1\) 复制当前 \(x_2\)，下一拍 \(x_2\) 复制求和点。

**第 4 步**　故

\[
x[k+1]=\begin{bmatrix}0&1\\-1/6&5/6\end{bmatrix}x[k]+\begin{bmatrix}0\\1\end{bmatrix}f[k].
\]

## 作答

状态矩阵迹为 \(5/6\)，行列式 \(1/6\)，对应特征根二分之一和三分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-39/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-41/)
