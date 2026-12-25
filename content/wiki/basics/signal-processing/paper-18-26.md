{
  "title": "内侧收敛域与左序列符号",
  "description": "清华大学 2022 · 第二题第4小题(2b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第4小题(2b)

已知某系统为

\[
y(n+1)-\frac{10}3y(n)+y(n-1)=x(n)
\]

（1）求 \(H(z)\)。

（2）求 \(h(n)\) 的各种可能结果，并讨论其收敛域、因果性。

**本题各问**　[含未来下标的差分关系](/wiki/basics/signal-processing/paper-18-24/)　·　[外侧收敛域对应的因果序列](/wiki/basics/signal-processing/paper-18-25/)　·　**内侧收敛域与左序列符号**　·　[稳定双边序列如何配两种展开](/wiki/basics/signal-processing/paper-18-27/)

## 解题过程

**本问**　内侧收敛域与左序列符号

\(H=z/[(z-3)(z-1/3)]\)，求最内侧收敛域的冲激响应。

**第 1 步**　先看收敛域在极点的哪一侧。同一有理式的两种展开分别为

\[
\frac{1}{1-az^{-1}}=\sum_{n=0}^{\infty}a^nz^{-n},\quad |z|>|a|
\]

\[
\frac{1}{1-az^{-1}}=-\sum_{m=1}^{\infty}(z/a)^m,\quad |z|<|a|
\]

内域从一次正幂开始，首样值在负一拍。

**第 2 步**　内域 \(|z|<1/3\) 要求两项都作左边展开。

**第 3 步**　用

\[
z/(z-a)\leftrightarrow-a^nu[-n-1]
\]

再乘各自权重 \(3/8,-3/8\)。

## 作答

\[
h[n]=\tfrac38(3^{-n}-3^n)u[-n-1].
\]

 非因果且不稳定。检查 \(h[-1]=1\)，可识别漏掉左序列负号的错误。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-25/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-27/)
