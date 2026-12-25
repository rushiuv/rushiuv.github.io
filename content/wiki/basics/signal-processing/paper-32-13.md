{
  "title": "为什么读出的是旧状态",
  "description": "重庆邮电大学 2021 · 第10题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第10题(2)

已知离散系统

\[
H(z)=\frac2{z^2+z+0.16}
\]

写出该系统矩阵形式的动态方程。

**本题各问**　[两只延迟器的状态矩阵](/wiki/basics/signal-processing/paper-32-12/)　·　**为什么读出的是旧状态**

## 解题过程

**本问**　为什么读出的是旧状态

传递函数 \(2/(z^2+z+0.16)\)，内部变量满足

\[
v[n]=x[n]-v[n-1]-0.16v[n-2]
\]

状态从旧到新为 \(v[n-2],v[n-1]\)。写输出方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　分子分母同时除以 \(z^2\) 后，分子成为 \(2z^{-2}\)。

**第 3 步**　这意味着内部变量要等两拍才读出，并乘以二。

**第 4 步**

\[
y[n]=\begin{bmatrix}2&0\end{bmatrix}q[n]+0x[n]
\]

## 作答

零初始时给一次单位激励，输出前两拍均为零，第三拍为 2。若输出行写成 \([0,2]\)，就会提前一拍。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-12/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-14/)
