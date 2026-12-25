{
  "title": "将并联递归改写成单一递推",
  "description": "南昌大学 2021 · 第13题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第13题(2)

系统如图所示。（1）求 \(H(z)\)。（2）描述其差分方程。

![题图](/images/signal819/diagrams/16-13.svg)

**本题各问**　[并联递归支路的等效传递函数](/wiki/basics/signal-processing/paper-16-13/)　·　**将并联递归改写成单一递推**

## 解题过程

**本问**　将并联递归改写成单一递推

系统上路与下路正反馈系数一和四分之一，末端二倍上路减下路，输入 \(f\)、输出 \(y\)，写差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　两路公共分母是

\[
(1-z^{-1})(1-z^{-1}/4)
\]

加权通分后分子为 \(1+z^{-1}/2\)。

**第 3 步**　将分母乘到输出端，逐项翻译为延迟。

**第 4 步**

\[
\begin{aligned}&y[n]-1.25y[n-1]+0.25y[n-2]\\&\quad =f[n]+0.5f[n-1]\end{aligned}
\]

## 作答

若零初态输入单位样值，第一拍后一拍输出为 \(1.75\)，正好是两倍一减四分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-13/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-15/)
