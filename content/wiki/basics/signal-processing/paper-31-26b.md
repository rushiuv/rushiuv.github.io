{
  "title": "用绝对面积判断两极点系统的稳定性",
  "description": "中南大学 2021 · 第八题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(3)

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

**本题各问**　[两个局部积分反馈串联](/wiki/basics/signal-processing/paper-31-24/)　·　[消去串联中间节点](/wiki/basics/signal-processing/paper-31-25/)　·　[两级局部反馈的冲激响应](/wiki/basics/signal-processing/paper-31-26/)　·　**用绝对面积判断两极点系统的稳定性**　·　[三个不同指数模态的零状态响应](/wiki/basics/signal-processing/paper-31-27/)

## 解题过程

**本问**　用绝对面积判断两极点系统的稳定性

因果 \(H=1/[(s+2)(s+3)]\)，判断 BIBO 稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　两极点均为负实数，因果收敛域包含虚轴。

**第 3 步**　还可用冲激响应

\[
h=(e^{-2t}-e^{-3t})u(t)
\]

 检查。

**第 4 步**　正时间第一项始终不少于第二项，绝对积分等于面积。

**第 5 步**

\[
\int|h(t)|dt=1/2-1/3=1/6
\]

## 作答

系统稳定。若输入幅度不超过一，则卷积输出的绝对值不会超过六分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-26/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-27/)
