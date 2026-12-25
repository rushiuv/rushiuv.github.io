{
  "title": "单位阶跃如何消除分子零点",
  "description": "陆军工程大学 2021 · 第四题第5小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(2)

已知某因果 LTI 系统的框图如图 11 所示。

（1）若系统函数

\[
H(s)=\frac{Y(s)}{F(s)}=\frac{s}{s^2+5s+6}
\]

求 \(a\) 和 \(b\) 的值。

（2）若系统函数仍为（1）中的 \(H(s)\)，求系统的单位阶跃响应 \(g(t)\)。

（3）当 \(a=2\) 时，若系统为稳定系统，求 \(b\) 的取值范围。

![题图](/images/signal819/diagrams/15-35.svg)

**本题各问**　[从目标闭环反求反馈参数](/wiki/basics/signal-processing/paper-15-35/)　·　**单位阶跃如何消除分子零点**　·　[二阶负反馈的稳定边界](/wiki/basics/signal-processing/paper-15-37/)

## 解题过程

**本问**　单位阶跃如何消除分子零点

因果闭环 \(H=s/(s^2+5s+6)\)，求单位阶跃响应。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　阶跃输入谱 \(1/s\) 与原点零点相消。

**第 3 步**　输出谱为 \(1/[(s+2)(s+3)]\)，拆开得 \(1/(s+2)-1/(s+3)\)。

## 作答

\[
g=(e^{-2t}-e^{-3t})u(t).
\]

 起始为零，最终也为零，这是闭环不传递直流的结果。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-35/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-37/)
