{
  "title": "两极点的因果单位样值响应",
  "description": "厦门大学 2020 · 第4题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第4题(2)

已知一个离散时间 LTI 因果系统用 \(f(n)\) 表示输入，\(y(n)\) 表示输出，该系统由一对包含中间信号 \(x(n)\) 的差分方程式确定。

\[
\begin{aligned}y(n)+\tfrac14y(n-1)&+x(n)\\+\tfrac12x(n-1)&=\tfrac23f(n)\end{aligned}
\]

\[
\begin{aligned}y(n)-\tfrac54y(n-1)&+2x(n)\\-2x(n-1)&=-\tfrac53f(n)\end{aligned}
\]

求该系统的 \(f(n)\) 和 \(y(n)\) 的单一的差分方程和该系统的单位脉冲响应。

**本题各问**　[两条差分式消去中间序列](/wiki/basics/signal-processing/paper-19-09/)　·　**两极点的因果单位样值响应**

## 解题过程

**本问**　两极点的因果单位样值响应

因果系统

\[
(1-3q/4+q^2/8)y=(3-q/2)f
\]

\(q\) 为单位延迟，求单位样值响应。

**第 1 步**　先拆开递推分母。

\[
1-3q/4+q^2/8=(1-q/2)(1-q/4)
\]

若按这两个因子的顺序设常数分子 \(A,B\)，通分比较系数有 \(A+B=3\) 和 \(A/4+B/2=1/2\)。

**第 2 步**　令 \(q=z^{-1}\)，将系统函数分解为 \(4/(1-q/2)-1/(1-q/4)\)。

**第 3 步**　选择两极点外部收敛域，两项都是因果指数。

**第 4 步**

\[
h[n]=[4(1/2)^n-(1/4)^n]u[n]
\]

## 作答

零号为三，一号为 \(7/4\)。直接递推为三的四分之三减二分之一，结果一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-09/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-11/)
