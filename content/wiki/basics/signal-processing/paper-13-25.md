{
  "title": "共享一个延时的前馈与反馈",
  "description": "华南理工大学 2021 · 第十题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题(1)

已知某离散时间系统的框图如下图所示。

（1）求系统函数 \(H(z)\)。（2）\(k\) 取何值时，系统 \(H(z)\) 是稳定的？（3）当 \(k=1\) 时，画出 \(H(z)\) 的零极点图，并求其收敛域。（4）当 \(k=1\) 时，求系统的差分方程。（5）设 \(x(n)=(\frac23)^n\)，求 \(y(n)\)。

![题图](/images/signal819/diagrams/13-25.svg)

**本题各问**　**共享一个延时的前馈与反馈**　·　[反馈权重稳定范围](/wiki/basics/signal-processing/paper-13-26/)　·　[一阶因果系统的零极点图](/wiki/basics/signal-processing/paper-13-27/)　·　[从一阶有理式还原递推](/wiki/basics/signal-processing/paper-13-28/)　·　[双边指数是系统的特征序列](/wiki/basics/signal-processing/paper-13-29/)

## 解题过程

**本问**　共享一个延时的前馈与反馈

令中间节点 \(v[n]=x[n]-kv[n-1]/3\)，输出 \(y[n]=v[n]-kv[n-1]/4\)。求系统函数。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　先看反馈节点，\(V/X=1/(1+kz^{-1}/3)\)。

**第 3 步**　再看输出端，\(Y/V=1-kz^{-1}/4\)。

**第 4 步**　两者相乘消去内部变量。

**第 5 步**

\[
H(z)=\frac{1-kz^{-1}/4}{1+kz^{-1}/3}
\]

## 作答

两个负权重分别出现在分子与分母，反馈项移到左侧后改变符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-24/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-26/)
