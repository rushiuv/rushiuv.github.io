{
  "title": "反馈取自积分器之前",
  "description": "武汉理工大学 2021 · 第十题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十题(1)

已知某连续系统框图如图所示，试以此写出该系统的状态方程和输出方程。

![题图](/images/signal819/diagrams/22-33.svg)

**本题各问**　**反馈取自积分器之前**　·　[直接读取第二积分器输出](/wiki/basics/signal-processing/paper-22-34/)

## 解题过程

**本问**　反馈取自积分器之前

两个积分器输出为 \(x_1,x_2\)，第二级输入 \(x_1+x_2\)，该输入乘二回到第一加法器，另有 \(-3x_1\) 回送和外部 \(e\)。写状态方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　积分器输入等于状态导数。

**第 3 步**　故 \(\dot x_2=x_1+x_2\)，第一式应写成

\[
\dot x_1=e-3x_1+2\dot x_2
\]

**第 4 步**　消去右侧导数。

**第 5 步**

\[
\dot x=\begin{bmatrix}-1&2\\1&1\end{bmatrix}x+\begin{bmatrix}1\\0\end{bmatrix}e
\]

## 作答

若把顶部反馈看成第二积分器之后取样，会漏掉 \(2x_1\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-32/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-34/)
