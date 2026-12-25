{
  "title": "两只延迟器的状态矩阵",
  "description": "重庆邮电大学 2021 · 第10题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第10题(1)

已知离散系统

\[
H(z)=\frac2{z^2+z+0.16}
\]

写出该系统矩阵形式的动态方程。

**本题各问**　**两只延迟器的状态矩阵**　·　[为什么读出的是旧状态](/wiki/basics/signal-processing/paper-32-13/)

## 解题过程

**本问**　两只延迟器的状态矩阵

给定 \(H(z)=2/(z^2+z+0.16)\)，用两只延迟器构造矩阵形式的动态方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　令内部变量满足

\[
v[n]=x[n]-v[n-1]-0.16v[n-2]
\]

**第 3 步**　按从旧到新取状态

\[
q_1=v[n-2],q_2=v[n-1]
\]

**第 4 步**　下一拍第一格接收第二格，第二格接收新算出的内部变量。

**第 5 步**

\[
q[n+1]=\begin{bmatrix}0&1\\-0.16&-1\end{bmatrix}q[n]+\begin{bmatrix}0\\1\end{bmatrix}x[n]
\]

![两只延迟器的状态矩阵](/images/signal819/papers/paper-32-12.svg)

## 作答

求状态矩阵的特征多项式恢复 \(z^2+z+0.16\)。调换状态顺序时输入列和输出行也必须随之调换。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-11/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-13/)
