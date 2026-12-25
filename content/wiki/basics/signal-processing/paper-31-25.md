{
  "title": "消去串联中间节点",
  "description": "中南大学 2021 · 第八题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(2)

某因果 LTI 连续时间系统，其框图结构如下图所示。求

（1）该系统的系统函数 \(H(s)\)。

（2）写出系统的输入输出方程。

（3）该系统的单位冲激响应 \(h(t)\)，并判断系统是否稳定，说明理由。

（4）若该系统的初始状态为零，输入信号

\[
f(t)=e^{-t}\cdot\varepsilon(t)
\]

 时，求系统的输出信号 \(y(t)\)。

![题图](/images/signal819/diagrams/31-24.svg)

**本题各问**　[两个局部积分反馈串联](/wiki/basics/signal-processing/paper-31-24/)　·　**消去串联中间节点**　·　[两级局部反馈的冲激响应](/wiki/basics/signal-processing/paper-31-26/)　·　[用绝对面积判断两极点系统的稳定性](/wiki/basics/signal-processing/paper-31-26b/)　·　[三个不同指数模态的零状态响应](/wiki/basics/signal-processing/paper-31-27/)

## 解题过程

**本问**　消去串联中间节点

两个积分支路分别满足

\[
\dot v=f-2v,\dot y=v-3y
\]

写输入与输出的微分方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　由后级可得 \(v=y'+3y\)，再求导得到 \(v'=y''+3y'\)。

**第 3 步**　将两式代入首级 \(v'+2v=f\)。

**第 4 步**

\[
y''+5y'+6y=f
\]

## 作答

特征多项式可还原为 \((s+2)(s+3)\)。两个一阶局部反馈形成二阶整体系统。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-24/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-26/)
