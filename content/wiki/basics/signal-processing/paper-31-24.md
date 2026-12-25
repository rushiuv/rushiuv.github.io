{
  "title": "两个局部积分反馈串联",
  "description": "中南大学 2021 · 第八题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(1)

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

**本题各问**　**两个局部积分反馈串联**　·　[消去串联中间节点](/wiki/basics/signal-processing/paper-31-25/)　·　[两级局部反馈的冲激响应](/wiki/basics/signal-processing/paper-31-26/)　·　[用绝对面积判断两极点系统的稳定性](/wiki/basics/signal-processing/paper-31-26b/)　·　[三个不同指数模态的零状态响应](/wiki/basics/signal-processing/paper-31-27/)

## 解题过程

**本问**　两个局部积分反馈串联

两个串联积分器各自把输出乘负二、负三回到本级输入。求总传函。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　令首级输出为 \(v\)，则 \(sV=F-2V\)，第二级 \(sY=V-3Y\)。

**第 3 步**　每路局部反馈将原点极点移至相应负实数。

**第 4 步**

\[
H(s)=\frac1{(s+2)(s+3)}
\]

## 作答

两路串联须乘传函，直流增益为二分之一乘三分之一，即六分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-23/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-25/)
