{
  "title": "由两级延迟读出递推式",
  "description": "华北电力大学 2021 · 第四题第6小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第6小题(1)

线性时不变离散系统结构如图所示。

（1）写出该系统的差分方程。（2）求系统系数 \(H(z)\)。（3）求该系统的单位响应 \(h(n)\)。（4）该系统是否稳定？说明原因。（5）画出系统的零极点图。

![题图](/images/signal819/diagrams/12-45.svg)

**本题各问**　**由两级延迟读出递推式**　·　[把递推式改写成分式](/wiki/basics/signal-processing/paper-12-46/)　·　[等阶离散传递函数的直接项](/wiki/basics/signal-processing/paper-12-47/)　·　[单位圆外极点如何导致不稳定](/wiki/basics/signal-processing/paper-12-48/)　·　[两个实零点与两个实极点](/wiki/basics/signal-processing/paper-12-49/)

## 解题过程

**本问**　由两级延迟读出递推式

求和点接收直达输入、延迟两拍输入乘负三、延迟一拍输出乘五和延迟两拍输出乘负六，写差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　输入两条支路分别为 \(x[n],-3x[n-2]\)。

**第 3 步**　反馈两条支路实际增益是五和负六。

**第 4 步**　把它们从右侧移至左侧后符号反转。

## 作答

\[
\begin{aligned}&y[n]-5y[n-1]+6y[n-2]\\&\quad =x[n]-3x[n-2].\end{aligned}
\]

 输入并无一拍抽头，不能多写一项。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-44/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-46/)
