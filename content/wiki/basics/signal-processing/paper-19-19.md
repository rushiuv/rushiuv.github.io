{
  "title": "输入与输出分属不同状态",
  "description": "厦门大学 2020 · 第8题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第8题(2)

已知

\[
\begin{bmatrix}\dot\lambda_1(t)\\\dot\lambda_2(t)\end{bmatrix}=\begin{bmatrix}1&0\\0&-3\end{bmatrix}\begin{bmatrix}\lambda_1(t)\\\lambda_2(t)\end{bmatrix}+\begin{bmatrix}1\\0\end{bmatrix}f(t)
\]

\[
y(t)=[0\quad1]\begin{bmatrix}\lambda_1(t)\\\lambda_2(t)\end{bmatrix}
\]

（1）求 \((sI-A)^{-1}\)。（2）求 \(H(s)\)。（3）求系统的全响应。

**本题各问**　[对角状态矩阵的预解式](/wiki/basics/signal-processing/paper-19-18/)　·　**输入与输出分属不同状态**　·　[未给初值时如何写全响应](/wiki/basics/signal-processing/paper-19-20/)

## 解题过程

**本问**　输入与输出分属不同状态

\[
A=\mathrm{diag}(1,-3)
\]

输入列 \(B=[1,0]^T\)，输出行 \(C=[0,1]\)，无直通。求系统函数。

**第 1 步**　状态矩阵为对角阵，因此两条状态方程可以分开积分。

\[
\dot\lambda_1-\lambda_1=f,\quad\dot\lambda_2+3\lambda_2=0
\]

第一式乘 \(e^{-t}\)，第二式乘 \(e^{3t}\)，左边都变成乘积的导数。由此可看出第二个状态只由初值决定。

**第 2 步**　输入只能改变第一状态，而输出只读第二状态。

**第 3 步**　由于 \(A\) 为对角阵，两者之间没有耦合。

**第 4 步**

\[
H=C(sI-A)^{-1}B=0
\]

## 作答

参考解把输出行换成了 \([1,0]\)，才得到 \(1/(s-1)\)。按题图，第一状态虽可能增长，却不会在输出中显现。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-18/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-20/)
