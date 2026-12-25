{
  "title": "二阶延迟结构的系统函数",
  "description": "西安邮电大学 2021 · 第六题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(1)

某 LTI 离散系统的系统框图如图所示。

（1）求该系统的系统函数 \(H(z)\)。

（2）求该系统的单位序列响应 \(h(k)\)。

（3）求该系统的单位阶跃响应 \(g(k)\)。

（4）写出该系统的后向差分方程。

（5）状态变量设置如图 3 所示，写出该系统矩阵形式的状态方程和输出方程。

![题图](/images/signal819/diagrams/24-36.svg)

**本题各问**　**二阶延迟结构的系统函数**　·　[单位序列响应的两种衰减率](/wiki/basics/signal-processing/paper-24-37/)　·　[阶跃响应要累计到当前拍](/wiki/basics/signal-processing/paper-24-38/)　·　[写出后向差分方程](/wiki/basics/signal-processing/paper-24-39/)　·　[两级延迟的矩阵状态更新](/wiki/basics/signal-processing/paper-24-40/)　·　[输出矩阵的直通系数](/wiki/basics/signal-processing/paper-24-41/)

## 解题过程

**本问**　二阶延迟结构的系统函数

求和点

\[
v=f+5v[k-1]/6-v[k-2]/6
\]

输出 \(5v[k]-v[k-1]\)。求传递函数。

**第 1 步**　用 \(r\) 表示一拍延迟。把求和点的反馈项移到左边，得

\[
(1-5r/6+r^2/6)V=F
\]

输出支路给出 \(Y=(5-r)V\)。两式消去 \(V\) 后，分母中两个延迟系数的和为 \(5/6\)，积为 \(1/6\)。

**第 2 步**　记 \(r=z^{-1}\)，前级递推给 \((1-5r/6+r^2/6)V=F\)，后级给 \(Y=(5-r)V\)。

**第 3 步**　消去中间量。

## 作答

\[
H=\frac{5-r}{(1-r/2)(1-r/3)}.
\]

 直接通路增益五，因果收敛域在半径二分之一之外。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-35/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-37/)
