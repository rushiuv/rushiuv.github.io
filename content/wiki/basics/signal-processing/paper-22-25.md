{
  "title": "从原点零点看输入导数",
  "description": "武汉理工大学 2021 · 第八题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(3)

已知系统零极点图如下，若输入信号 \(e^{3t}\)（\(-\infty<t<\infty\)），输出信号为 \(\frac3{20}e^{3t}\)。求（1）系统函数 \(H(s)\) 及其单位冲激响应 \(h(t)\)。

（2）若输入信号 \(e(t)=\varepsilon(t)\)，求其响应 \(r(t)\)。

（3）写出系统的微分方程。

（4）画出系统框图。

![题图](/images/signal819/diagrams/22-23.svg)

**本题各问**　[双边指数标定传函](/wiki/basics/signal-processing/paper-22-23/)　·　[由指数实验反演冲激响应](/wiki/basics/signal-processing/paper-22-23b/)　·　[原点零点消去阶跃极点](/wiki/basics/signal-processing/paper-22-24/)　·　**从原点零点看输入导数**　·　[两积分器如何选择输出节点](/wiki/basics/signal-processing/paper-22-26/)

## 解题过程

**本问**　从原点零点看输入导数

系统

\[
H(s)=R/E=s/[(s+1)(s+2)]
\]

写出输入输出微分方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　交叉相乘，输出端多项式为 \(s^2+3s+2\)，输入端为 \(s\)。

**第 3 步**　每个正幂对应相应阶导数，常数项仍然要乘输出本身。

**第 4 步**

\[
r''+3r'+2r=e'
\]

## 作答

不能将 \(2r\) 写成常数二。输入恒定后右端为零，符合阶跃响应最终退回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-24/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-26/)
