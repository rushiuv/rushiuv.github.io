{
  "title": "转置二阶结构的传递函数",
  "description": "清华大学 2022 · 第三题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(1)

如图所示系统。

（1）求系统函数 \(H(z)\)。

（2）若 \(a_1=-1\)，\(a_2=2\)，\(b_0=1\)，\(b_1=2\)，\(b_2=1\)，系统是否稳定？

（3）若 \(a_1=-1\)，\(a_2=-0.99\)，\(b_0=0\)，\(b_1=1\)，\(b_2=0\)，输入

\[
\cos(\frac\pi3n)
\]

求输出 \(y(n)\)。

![题图](/images/signal819/diagrams/18-33.svg)

**本题各问**　**转置二阶结构的传递函数**　·　[正反馈分母的稳定检查](/wiki/basics/signal-processing/paper-18-34/)　·　[在指定数字频率求复增益](/wiki/basics/signal-processing/paper-18-35/)

## 解题过程

**本问**　转置二阶结构的传递函数

图中当前输入分别经 \(b_0,b_1,b_2\) 后延迟零、一、两拍，输出还以 \(a_1,a_2\) 正反馈一、两拍。求系统函数。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　令 \(r=z^{-1}\)，从最内求和点向外展开

\[
Y=b_0X+r[b_1X+a_1Y+r(b_2X+a_2Y)]
\]

**第 3 步**　把含输出项移回左边。

## 作答

\[
H=\frac{b_0+b_1r+b_2r^2}{1-a_1r-a_2r^2}.
\]

 图中反馈按相加处理，移项才产生减号。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-32/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-34/)
