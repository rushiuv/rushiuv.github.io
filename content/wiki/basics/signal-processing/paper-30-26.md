{
  "title": "由微分方程分子读出输出矩阵",
  "description": "中国石油大学 2021 · 第七题(b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题(b)

已知描述某连续系统的微分方程为

\[
\begin{aligned}&y'''(t)+5y''(t)+2y'(t)+y(t)\\&\quad =3f'(t)-4f(t)\end{aligned}
\]

列出该系统矩阵形式的状态方程和输出方程。

**本题各问**　[用三个积分器写矩阵状态方程](/wiki/basics/signal-processing/paper-30-25/)　·　**由微分方程分子读出输出矩阵**

## 解题过程

**本问**　由微分方程分子读出输出矩阵

系统

\[
y'''+5y''+2y'+y=3f'-4f
\]

已选 \(q'''+5q''+2q'+q=f\) 及

\[
x=(q,q',q'')^\mathsf T
\]

求输出方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　将辅助方程两边求导乘 3，再减去原辅助方程的四倍。

**第 3 步**　左边变成相同微分算子作用于 \(3q'-4q\)，右边正是目标的 \(3f'-4f\)。

## 作答

\[
y=\begin{bmatrix}-4&3&0\end{bmatrix}x,\quad D=0
\]

复核分子为 \(3s-4\)，第二项系数取正。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-25/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-27/)
