{
  "title": "从两条反馈支路消去中间量",
  "description": "北京交通大学 2017 · 第四题第1小题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第1小题(1)

已知某因果离散 LTI 系统的模拟框图如图 5 所示，图中 \(q_1[k]\) 和 \(q_2[k]\) 是系统的状态变量。

（1）写出描述该系统输入和输出关系的差分方程。

（2）求出该系统的系统函数 \(H(z)\) 和单位脉冲响应 \(h[k]\)，并判断该系统是否稳定。

（3）写出描述该系统的状态方程和输出方程。

![题图](/images/signal819/diagrams/03-35.svg)

**本题各问**　**从两条反馈支路消去中间量**　·　[单位圆外的因果极点](/wiki/basics/signal-processing/paper-03-36/)　·　[状态排列与反馈符号](/wiki/basics/signal-processing/paper-03-37/)

## 解题过程

**本问**　从两条反馈支路消去中间量

框图求和点输出

\[
v[k]=x[k]-5v[k-1]-6v[k-2]
\]

输出 \(y[k]=v[k]+v[k-1]\)，写输入输出差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　将求和点方程移项，再把整式延迟一个采样周期。

**第 3 步**　两式相加后，同一系数下出现相邻两拍的和，恰好可以用输出序列替代。

**第 4 步**

\[
\begin{aligned}&y[k]+5y[k-1]+6y[k-2]\\&\quad =x[k]+x[k-1].\end{aligned}
\]

## 作答

反馈在原求和点为负，移到方程左侧成为正。输出抽头形成右侧延迟项。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-34/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-36/)
