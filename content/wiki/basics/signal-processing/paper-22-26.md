{
  "title": "两积分器如何选择输出节点",
  "description": "武汉理工大学 2021 · 第八题(4) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(4)

已知系统零极点图如下，若输入信号 \(e^{3t}\)（\(-\infty<t<\infty\)），输出信号为 \(\frac3{20}e^{3t}\)。求（1）系统函数 \(H(s)\) 及其单位冲激响应 \(h(t)\)。

（2）若输入信号 \(e(t)=\varepsilon(t)\)，求其响应 \(r(t)\)。

（3）写出系统的微分方程。

（4）画出系统框图。

![题图](/images/signal819/diagrams/22-23.svg)

**本题各问**　[双边指数标定传函](/wiki/basics/signal-processing/paper-22-23/)　·　[由指数实验反演冲激响应](/wiki/basics/signal-processing/paper-22-23b/)　·　[原点零点消去阶跃极点](/wiki/basics/signal-processing/paper-22-24/)　·　[从原点零点看输入导数](/wiki/basics/signal-processing/paper-22-25/)　·　**两积分器如何选择输出节点**

## 解题过程

**本问**　两积分器如何选择输出节点

为 \(H=s/(s^2+3s+2)\) 画不含微分器的实现框图。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　令两个串联积分器的输出依次为 \(v,w\)，输入加法器计算 \(e-3v-2w\)。

**第 3 步**　于是 \(\dot v=e-3v-2w\)，\(\dot w=v\)。

**第 4 步**　消去 \(w\) 可得

\[
V/E=s/(s^2+3s+2)
\]

![两积分器如何选择输出节点](/images/signal819/papers/paper-22-26.svg)

## 作答

在第一个积分器之后取 \(r=v\)。若取第二个积分器输出，分子将变为一。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-25/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-27/)
