{
  "title": "两个特征值求状态转移矩阵",
  "description": "北京邮电大学 2021 · 第十三题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第十三题第4小题

描述某 2 阶连续时间系统的状态方程和输出方程分别为

\[
\dot\Lambda=A\Lambda+BE
\]

\(R=C\Lambda+DE\)，\(\Lambda\) 为状态变量矩阵，\(E\) 为输入信号矩阵，\(R\) 为输出信号矩阵，其中矩阵

\[
A=\begin{bmatrix}-1&2\\-1&-4\end{bmatrix}
\]

求得状态转移矩阵为＿＿。

## 解题过程

二阶系统的 \(A\) 依次有行 \((-1,2),(-1,-4)\)，求状态转移矩阵。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　特征多项式为

\[
(\lambda+2)(\lambda+3)
\]

**第 3 步**　由凯莱–哈密顿定理，矩阵指数可写成 \(aI+bA\)。

**第 4 步**　令

\[
p=e^{-2t},q=e^{-3t}
\]

则

\[
a-2b=p,a-3b=q
\]

解得

\[
a=3p-2q,b=p-q
\]

**第 5 步**

\[
\Phi(t)=\begin{bmatrix}2p-q&2(p-q)\\q-p&2q-p\end{bmatrix}
\]

## 作答

零时刻退化为单位阵，导数在零时刻还原 \(A\)，两项检查能发现符号或对角元错误。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-38/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-40/)
