{
  "title": "用三个积分器写矩阵状态方程",
  "description": "中国石油大学 2021 · 第七题(a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题(a)

已知描述某连续系统的微分方程为

\[
\begin{aligned}&y'''(t)+5y''(t)+2y'(t)+y(t)\\&\quad =3f'(t)-4f(t)\end{aligned}
\]

列出该系统矩阵形式的状态方程和输出方程。

**本题各问**　**用三个积分器写矩阵状态方程**　·　[由微分方程分子读出输出矩阵](/wiki/basics/signal-processing/paper-30-26/)

## 解题过程

**本问**　用三个积分器写矩阵状态方程

系统

\[
y'''+5y''+2y'+y=3f'-4f
\]

求一种矩阵状态方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　引入辅助量 \(q\) 满足 \(q'''+5q''+2q'+q=f\)，取

\[
x=(q,q',q'')^\mathsf T
\]

**第 3 步**　这样输入无须求导，前两行由积分链决定，第三行将最高阶导数单独写出。

## 作答

\[
\dot x=\begin{bmatrix}0&1&0\\0&0&1\\-1&-2&-5\end{bmatrix}x+\begin{bmatrix}0\\0\\1\end{bmatrix}f
\]

末行三项均为负，特别注意中间系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-24/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-26/)
