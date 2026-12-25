{
  "title": "正反馈分母的稳定检查",
  "description": "清华大学 2022 · 第三题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(2)

如图所示系统。

（1）求系统函数 \(H(z)\)。

（2）若 \(a_1=-1\)，\(a_2=2\)，\(b_0=1\)，\(b_1=2\)，\(b_2=1\)，系统是否稳定？

（3）若 \(a_1=-1\)，\(a_2=-0.99\)，\(b_0=0\)，\(b_1=1\)，\(b_2=0\)，输入

\[
\cos(\frac\pi3n)
\]

求输出 \(y(n)\)。

![题图](/images/signal819/diagrams/18-33.svg)

**本题各问**　[转置二阶结构的传递函数](/wiki/basics/signal-processing/paper-18-33/)　·　**正反馈分母的稳定检查**　·　[在指定数字频率求复增益](/wiki/basics/signal-processing/paper-18-35/)

## 解题过程

**本问**　正反馈分母的稳定检查

二阶结构分母为

\[
1-a_1z^{-1}-a_2z^{-2}
\]

取

\[
a_1=-1,a_2=2
\]

前馈依次为一、二、一。判断稳定性。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　同乘 \(z^2\) 后有

\[
H=\frac{(z+1)^2}{z^2+z-2}=\frac{(z+1)^2}{(z+2)(z-1)}.
\]

 极点负二在单位圆外。

**第 3 步**　正一正好在圆上，分子没有消去任何极点。

## 作答

因果系统不稳定。即使允许非因果展开，单位圆上的极点也排除了绝对可和。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-33/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-35/)
