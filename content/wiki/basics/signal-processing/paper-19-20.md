{
  "title": "未给初值时如何写全响应",
  "description": "厦门大学 2020 · 第8题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第8题(3)

已知

\[
\begin{bmatrix}\dot\lambda_1(t)\\\dot\lambda_2(t)\end{bmatrix}=\begin{bmatrix}1&0\\0&-3\end{bmatrix}\begin{bmatrix}\lambda_1(t)\\\lambda_2(t)\end{bmatrix}+\begin{bmatrix}1\\0\end{bmatrix}f(t)
\]

\[
y(t)=[0\quad1]\begin{bmatrix}\lambda_1(t)\\\lambda_2(t)\end{bmatrix}
\]

（1）求 \((sI-A)^{-1}\)。（2）求 \(H(s)\)。（3）求系统的全响应。

**本题各问**　[对角状态矩阵的预解式](/wiki/basics/signal-processing/paper-19-18/)　·　[输入与输出分属不同状态](/wiki/basics/signal-processing/paper-19-19/)　·　**未给初值时如何写全响应**

## 解题过程

**本问**　未给初值时如何写全响应

\[
\dot\lambda_1=\lambda_1+f
\]

\[
\dot\lambda_2=-3\lambda_2
\]

输出 \(y=\lambda_2\)，求系统全响应。

**第 1 步**　状态矩阵为对角阵，因此两条状态方程可以分开积分。

\[
\dot\lambda_1-\lambda_1=f,\quad\dot\lambda_2+3\lambda_2=0
\]

第一式乘 \(e^{-t}\)，第二式乘 \(e^{3t}\)，左边都变成乘积的导数。由此可看出第二个状态只由初值决定。

**第 2 步**　第二状态没有输入驱动，只需解自身的齐次方程。

**第 3 步**　第一状态与外部激励均不进入输出，零状态响应恒为零。

**第 4 步**

\[
y(t)=\lambda_2(0)e^{-3t},\quad t\ge0
\]

## 作答

题面未指定第二状态初值，应保留参数。若初态为零，输出对任何输入均为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-19/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)
