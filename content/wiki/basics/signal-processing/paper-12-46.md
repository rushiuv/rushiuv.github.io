{
  "title": "把递推式改写成分式",
  "description": "华北电力大学 2021 · 第四题第6小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第6小题(2)

线性时不变离散系统结构如图所示。

（1）写出该系统的差分方程。（2）求系统系数 \(H(z)\)。（3）求该系统的单位响应 \(h(n)\)。（4）该系统是否稳定？说明原因。（5）画出系统的零极点图。

![题图](/images/signal819/diagrams/12-45.svg)

**本题各问**　[由两级延迟读出递推式](/wiki/basics/signal-processing/paper-12-45/)　·　**把递推式改写成分式**　·　[等阶离散传递函数的直接项](/wiki/basics/signal-processing/paper-12-47/)　·　[单位圆外极点如何导致不稳定](/wiki/basics/signal-processing/paper-12-48/)　·　[两个实零点与两个实极点](/wiki/basics/signal-processing/paper-12-49/)

## 解题过程

**本问**　把递推式改写成分式

给定

\[
\begin{aligned}&y[n]=x[n]-3x[n-2]\\&\quad +5y[n-1]-6y[n-2]\end{aligned}
\]

求系统函数。

**第 1 步**　把输出的历史项全部放到左侧，得到

\[
H(z)=\frac{1-3z^{-2}}{1-5z^{-1}+6z^{-2}}
\]

分母分解为两个一阶因子。因果时取最外域，且分子分母同次，求样值响应时不能遗漏直达项。

**第 2 步**　初态清零，延迟转化为 \(z^{-1}\)。

**第 3 步**　把输出对应项提取后得到

\[
Y(1-5z^{-1}+6z^{-2})=X(1-3z^{-2})
\]

## 作答

\[
H=\frac{z^2-3}{z^2-5z+6}.
\]

 最高次系数之比为一，对应输入直达。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-45/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-47/)
