{
  "title": "两条差分式消去中间序列",
  "description": "厦门大学 2020 · 第4题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第4题(1)

已知一个离散时间 LTI 因果系统用 \(f(n)\) 表示输入，\(y(n)\) 表示输出，该系统由一对包含中间信号 \(x(n)\) 的差分方程式确定。

\[
\begin{aligned}y(n)+\tfrac14y(n-1)&+x(n)\\+\tfrac12x(n-1)&=\tfrac23f(n)\end{aligned}
\]

\[
\begin{aligned}y(n)-\tfrac54y(n-1)&+2x(n)\\-2x(n-1)&=-\tfrac53f(n)\end{aligned}
\]

求该系统的 \(f(n)\) 和 \(y(n)\) 的单一的差分方程和该系统的单位脉冲响应。

**本题各问**　**两条差分式消去中间序列**　·　[两极点的因果单位样值响应](/wiki/basics/signal-processing/paper-19-10/)

## 解题过程

**本问**　两条差分式消去中间序列

设 \(q\) 为一拍延迟，

\[
(1+q/4)y+(1+q/2)x=2f/3
\]

\[
(1-5q/4)y+(2-2q)x=-5f/3
\]

消去 \(x\)。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　第一式乘 \(2-2q\)，第二式乘 \(1+q/2\)，再相减。

**第 3 步**　两边的 \(x\) 系数完全相同。

**第 4 步**　整理剩余项得到 \(y\) 的系数为 \(1-3q/4+q^2/8\)，输入系数为 \(3-q/2\)。

**第 5 步**

\[
\begin{aligned}&y[n]-\tfrac34y[n-1]+\tfrac18y[n-2]\\&\quad =3f[n]-\tfrac12f[n-1]\end{aligned}
\]

## 作答

原第二式右边带负号，消元时减去该项相当于相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-08/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-10/)
