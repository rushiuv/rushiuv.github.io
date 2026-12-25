{
  "title": "全响应中的衰减项如何合并",
  "description": "西北工业大学 2020 · 第五题(5c) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题(5c)

已知系统如图所示。

（1）求 \(H(z)\)。

（2）说明系统的稳定性。

（3）写出差分方程。

（4）求单位响应 \(h(k)\)。

（5）若激励 \(f(k)=u(k)\)，初始条件 \(y_x(0)=1\)，\(y_x(1)=1\)，求零输入响应 \(y_x(k)\)、零状态响应 \(y_f(k)\) 和全响应 \(y(k)\)。

![题图](/images/signal819/diagrams/25-18.svg)

**本题各问**　[含直通与一拍输出的反馈系统](/wiki/basics/signal-processing/paper-25-18/)　·　[抵消单位圆极点后怎么判稳定](/wiki/basics/signal-processing/paper-25-19/)　·　[保留内部模态的差分方程](/wiki/basics/signal-processing/paper-25-20/)　·　[约简后的单位样值响应](/wiki/basics/signal-processing/paper-25-21/)　·　[给定零输入的前两拍](/wiki/basics/signal-processing/paper-25-22/)　·　[阶跃通过衰减系统](/wiki/basics/signal-processing/paper-25-23/)　·　**全响应中的衰减项如何合并**

## 解题过程

**本问**　全响应中的衰减项如何合并

差分方程

\[
\begin{aligned}&y[k]+0.8y[k-1]-0.2y[k-2]\\&\quad =f[k]+f[k-1]\end{aligned}
\]

零输入项前两拍均为一，\(f=u[k]\)，求全响应。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　按指定递推，零输入部分是 \(5(0.2)^k/3-2(-1)^k/3\)，零状态部分为 \(5/4-(0.2)^k/4\)。

**第 3 步**　衰减项系数相加得 \(5/3-1/4=17/12\)。

**第 4 步**

\[
y[k]=\tfrac54+\tfrac{17}{12}(0.2)^k-\tfrac23(-1)^k,\quad k\ge0
\]

## 作答

前两拍应为二、二点二。这里的初值给的是零输入部分，不能直接当作全响应的前两拍。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-23/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)
