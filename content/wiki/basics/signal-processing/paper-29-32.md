{
  "title": "从右边指数响应判断因果性和稳定性",
  "description": "中国科学院大学 2021 · 第七题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第3小题

某 LTI 系统中，输入 \(x(n)=(1/6)^nu(n)\) 时，输出

\[
y(n)=[a(\frac12)^n+10(\frac13)^n]u(n)
\]

输入 \(x(n)=(-1)^n\) 时，输出 \(y(n)=\frac74(-1)^n\)。

（1）求系统函数。

（2）确定系统差分方程。

（3）确定该系统的因果性、稳定性。

**本题各问**　[两组输入如何确定未知指数权重](/wiki/basics/signal-processing/paper-29-30/)　·　[由修正的两个零点恢复递推系数](/wiki/basics/signal-processing/paper-29-31/)　·　**从右边指数响应判断因果性和稳定性**

## 解题过程

**本问**　从右边指数响应判断因果性和稳定性

首组右边序列相除得到

\[
H=(1-q/6)(1-2q)/[(1-q/2)(1-q/3)]
\]

\(q=z^{-1}\)。判断因果性和稳定性。

**第 1 步**　先看收敛域在极点的哪一侧。同一有理式的两种展开分别为

\[
\frac{1}{1-az^{-1}}=\sum_{n=0}^{\infty}a^nz^{-n},\quad |z|>|a|
\]

\[
\frac{1}{1-az^{-1}}=-\sum_{m=1}^{\infty}(z/a)^m,\quad |z|<|a|
\]

内域从一次正幂开始，首样值在负一拍。

**第 2 步**　第一组输出是右边的两个衰减指数。

**第 3 步**　再乘有限的因果逆输入因子 \(1-q/6\) 仍是右边序列，所以选 \(|z|>1/2\)。

**第 4 步**　收敛域包含单位圆，两项指数都绝对可和。

## 作答

系统因果且稳定。位于 \(z=2\) 的零点只影响逆系统性质，不会把本系统变成不稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-31/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-33/)
