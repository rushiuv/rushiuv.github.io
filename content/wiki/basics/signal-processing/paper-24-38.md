{
  "title": "阶跃响应要累计到当前拍",
  "description": "西安邮电大学 2021 · 第六题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(3)

某 LTI 离散系统的系统框图如图所示。

（1）求该系统的系统函数 \(H(z)\)。

（2）求该系统的单位序列响应 \(h(k)\)。

（3）求该系统的单位阶跃响应 \(g(k)\)。

（4）写出该系统的后向差分方程。

（5）状态变量设置如图 3 所示，写出该系统矩阵形式的状态方程和输出方程。

![题图](/images/signal819/diagrams/24-36.svg)

**本题各问**　[二阶延迟结构的系统函数](/wiki/basics/signal-processing/paper-24-36/)　·　[单位序列响应的两种衰减率](/wiki/basics/signal-processing/paper-24-37/)　·　**阶跃响应要累计到当前拍**　·　[写出后向差分方程](/wiki/basics/signal-processing/paper-24-39/)　·　[两级延迟的矩阵状态更新](/wiki/basics/signal-processing/paper-24-40/)　·　[输出矩阵的直通系数](/wiki/basics/signal-processing/paper-24-41/)

## 解题过程

**本问**　阶跃响应要累计到当前拍

因果系统

\[
H=(5-r)/[(1-r/2)(1-r/3)]
\]

\(r=z^{-1}\)，求单位阶跃响应。

**第 1 步**　用 \(r\) 表示一拍延迟。把求和点的反馈项移到左边，得

\[
(1-5r/6+r^2/6)V=F
\]

输出支路给出 \(Y=(5-r)V\)。两式消去 \(V\) 后，分母中两个延迟系数的和为 \(5/6\)，积为 \(1/6\)。

**第 2 步**　将

\[
h[k]=9(1/2)^k-4(1/3)^k
\]

 从零累计至 \(k\)。

**第 3 步**　分别得到 \(18(1-2^{-k-1})\) 和 \(-6(1-3^{-k-1})\)。

## 作答

\[
g[k]=(12-9\cdot2^{-k}+2\cdot3^{-k})u[k].
\]

 首值五、终值十二。汇编把阶跃谱写成一拍延迟，漏掉了累加。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-37/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-39/)
