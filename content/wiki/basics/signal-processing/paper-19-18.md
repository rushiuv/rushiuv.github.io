{
  "title": "对角状态矩阵的预解式",
  "description": "厦门大学 2020 · 第8题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第8题(1)

已知

\[
\begin{bmatrix}\dot\lambda_1(t)\\\dot\lambda_2(t)\end{bmatrix}=\begin{bmatrix}1&0\\0&-3\end{bmatrix}\begin{bmatrix}\lambda_1(t)\\\lambda_2(t)\end{bmatrix}+\begin{bmatrix}1\\0\end{bmatrix}f(t)
\]

\[
y(t)=[0\quad1]\begin{bmatrix}\lambda_1(t)\\\lambda_2(t)\end{bmatrix}
\]

（1）求 \((sI-A)^{-1}\)。（2）求 \(H(s)\)。（3）求系统的全响应。

**本题各问**　**对角状态矩阵的预解式**　·　[输入与输出分属不同状态](/wiki/basics/signal-processing/paper-19-19/)　·　[未给初值时如何写全响应](/wiki/basics/signal-processing/paper-19-20/)

## 解题过程

**本问**　对角状态矩阵的预解式

状态矩阵

\[
A=\mathrm{diag}(1,-3)
\]

求 \((sI-A)^{-1}\)。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　从 \(sI\) 对角元分别减去一和负三，非对角仍为零。

**第 3 步**　只要两个对角元均非零，逐项取倒数即可。

**第 4 步**

\[
\Phi(s)=\begin{bmatrix}1/(s-1)&0\\0&1/(s+3)\end{bmatrix}
\]

## 作答

在一和负三处不可逆。此处是内部状态模态，未必都出现在外部传递函数中。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-17/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-19/)
