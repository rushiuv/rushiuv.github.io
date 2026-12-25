{
  "title": "含未来下标的差分关系",
  "description": "清华大学 2022 · 第二题第4小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第4小题(1)

已知某系统为

\[
y(n+1)-\frac{10}3y(n)+y(n-1)=x(n)
\]

（1）求 \(H(z)\)。

（2）求 \(h(n)\) 的各种可能结果，并讨论其收敛域、因果性。

**本题各问**　**含未来下标的差分关系**　·　[外侧收敛域对应的因果序列](/wiki/basics/signal-processing/paper-18-25/)　·　[内侧收敛域与左序列符号](/wiki/basics/signal-processing/paper-18-26/)　·　[稳定双边序列如何配两种展开](/wiki/basics/signal-processing/paper-18-27/)

## 解题过程

**本问**　含未来下标的差分关系

系统

\[
y[n+1]-10y[n]/3+y[n-1]=x[n]
\]

求系统函数。

**第 1 步**　在零状态下，超前和滞后一拍分别乘 \(z\) 和它的倒数。两边同乘 \(z\)，得到

\[
(z^2-10z/3+1)Y=zX
\]

二次式两根之积为 1，和为 \(10/3\)，所以两根恰为 3 和 \(1/3\)。

**第 2 步**　全式先退一拍，使当前输出位于首项，输入也须退一拍。

**第 3 步**　零状态变换，令 \(r=z^{-1}\)，有

\[
H=\frac r{1-10r/3+r^2}=\frac r{(1-3r)(1-r/3)}.
\]

## 作答

极点三和三分之一。分子的一拍延迟不可遗漏，差分式本身没有指定收敛域。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-23/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-25/)
