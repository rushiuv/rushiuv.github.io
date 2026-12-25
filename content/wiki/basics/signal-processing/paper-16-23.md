{
  "title": "从三条支路消去超前状态",
  "description": "南昌大学 2021 · 第18题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第18题(1)

系统如图所示，请写出以 \(x_1(n)\)、\(x_2(n)\)、\(x_3(n)\) 为状态变量的状态方程和输出方程。

![题图](/images/signal819/diagrams/16-23.svg)

**本题各问**　**从三条支路消去超前状态**　·　[输出方程如何读取支路正负号](/wiki/basics/signal-processing/paper-16-24/)

## 解题过程

**本问**　从三条支路消去超前状态

图中 \((z-2)X_2=F+X_3-X_2\)，\((z+2)X_1=(z+3)X_2\)，\((z+1)X_3=zX_1\)。以 \(x_1,x_2,x_3\) 为状态写递推。

**第 1 步**　先把第一条节点关系中的自反馈移到左边。

\[
(z-1)X_2=F+X_3
\]

再由第二条关系把 \(X_1\) 表成 \(X_2\) 的倍数，代回剩余节点。消元时先保留公共分母，最后再约分。

**第 2 步**　用上标 \(+\) 表示下一拍。

**第 3 步**　第一式给 \(x_2^+=f+x_3+x_2\)。

**第 4 步**　把它代入

\[
x_1^+=x_2^++3x_2-2x_1
\]

再用 \(x_3^+=x_1^+-x_3\)，得到

\[
x^+=\begin{bmatrix}-2&4&1\\0&1&1\\-2&4&0\end{bmatrix}x+\begin{bmatrix}1\\1\\1\end{bmatrix}f
\]

## 作答

按图下支路分母为 \(z+1\)，故末行第三项为零。若误读成 \(z-1\) 才会得到参考解的二。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-22/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-24/)
