{
  "title": "直接读取第二积分器输出",
  "description": "武汉理工大学 2021 · 第十题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十题(2)

已知某连续系统框图如图所示，试以此写出该系统的状态方程和输出方程。

![题图](/images/signal819/diagrams/22-33.svg)

**本题各问**　[反馈取自积分器之前](/wiki/basics/signal-processing/paper-22-33/)　·　**直接读取第二积分器输出**

## 解题过程

**本问**　直接读取第二积分器输出

系统的两个积分器状态依次为 \(x_1,x_2\)，输出线从第二个积分器之后引出，求输出方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　末端没有额外加法或比例运算，输出即第二状态。

**第 3 步**　第一状态通过第二积分器影响未来输出，当前读数中没有独立权重。

**第 4 步**

\[
r=[0\quad1]x,\quad D=0
\]

## 作答

状态与输出同维度关系可核对为一行两列乘两行一列，得到一个标量。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-33/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)
