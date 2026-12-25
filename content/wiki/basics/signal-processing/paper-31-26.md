{
  "title": "两级局部反馈的冲激响应",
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

**本题各问**　[两个局部积分反馈串联](/wiki/basics/signal-processing/paper-31-24/)　·　[消去串联中间节点](/wiki/basics/signal-processing/paper-31-25/)　·　**两级局部反馈的冲激响应**　·　[用绝对面积判断两极点系统的稳定性](/wiki/basics/signal-processing/paper-31-26b/)　·　[三个不同指数模态的零状态响应](/wiki/basics/signal-processing/paper-31-27/)

## 解题过程

**本问**　两级局部反馈的冲激响应

因果 \(H=1/[(s+2)(s+3)]\)，求单位冲激响应。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　在负二处去掉第一因子后余下一，在负三处去掉第二因子后余下负一。

**第 3 步**　因果响应选两个右边指数，相减得到

\[
h(t)=(e^{-2t}-e^{-3t})u(t)
\]

## 作答

两项在零时刻正好抵消，随后先上升再回落。零点处的右导数为一。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-25/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-26b/)
