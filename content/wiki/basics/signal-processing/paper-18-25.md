{
  "title": "外侧收敛域对应的因果序列",
  "description": "清华大学 2022 · 第二题第4小题(2a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第4小题(2a)

已知某系统为

\[
y(n+1)-\frac{10}3y(n)+y(n-1)=x(n)
\]

（1）求 \(H(z)\)。

（2）求 \(h(n)\) 的各种可能结果，并讨论其收敛域、因果性。

**本题各问**　[含未来下标的差分关系](/wiki/basics/signal-processing/paper-18-24/)　·　**外侧收敛域对应的因果序列**　·　[内侧收敛域与左序列符号](/wiki/basics/signal-processing/paper-18-26/)　·　[稳定双边序列如何配两种展开](/wiki/basics/signal-processing/paper-18-27/)

## 解题过程

**本问**　外侧收敛域对应的因果序列

\(H=z/[(z-3)(z-1/3)]\)，求因果冲激响应和收敛域。

**第 1 步**　在零状态下，超前和滞后一拍分别乘 \(z\) 和它的倒数。两边同乘 \(z\)，得到

\[
(z^2-10z/3+1)Y=zX
\]

二次式两根之积为 1，和为 \(10/3\)，所以两根恰为 3 和 \(1/3\)。

**第 2 步**　部分分式为

\[
\frac38[z/(z-3)-z/(z-1/3)]
\]

**第 3 步**　因果要求两项都向右展开，所以取 \(|z|>3\)。

## 作答

\[
h[n]=\tfrac38(3^n-3^{-n})u[n].
\]

 首拍零，一拍为一。含增长模态，故虽因果却不稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-24/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-26/)
