{
  "title": "在指定数字频率求复增益",
  "description": "清华大学 2022 · 第三题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(3)

如图所示系统。

（1）求系统函数 \(H(z)\)。

（2）若 \(a_1=-1\)，\(a_2=2\)，\(b_0=1\)，\(b_1=2\)，\(b_2=1\)，系统是否稳定？

（3）若 \(a_1=-1\)，\(a_2=-0.99\)，\(b_0=0\)，\(b_1=1\)，\(b_2=0\)，输入

\[
\cos(\frac\pi3n)
\]

求输出 \(y(n)\)。

![题图](/images/signal819/diagrams/18-33.svg)

**本题各问**　[转置二阶结构的传递函数](/wiki/basics/signal-processing/paper-18-33/)　·　[正反馈分母的稳定检查](/wiki/basics/signal-processing/paper-18-34/)　·　**在指定数字频率求复增益**

## 解题过程

**本问**　在指定数字频率求复增益

反馈

\[
a_1=-1,a_2=-0.99
\]

前馈仅 \(b_1=1\)，按图正反馈。求双边 \(\cos(\pi n/3)\) 的输出。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　正确分母为 \(1+z^{-1}+0.99z^{-2}\)，极点模为

\[
\sqrt{0.99}<1
\]

**第 3 步**　令 \(\theta=\pi/3\)，则

\[
H=\frac1{e^{j\theta}+1+0.99e^{-j\theta}}=\frac1{1.995+j0.005\sqrt3}.
\]

## 作答

令 \(d=0.005\sqrt3\)，输出为

\[
\cos(\theta n-\arctan(d/1.995))/\sqrt{1.995^2+d^2}
\]

汇编在分母误换符号并改变输入频率，不能沿用百倍结果。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-34/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-36/)
