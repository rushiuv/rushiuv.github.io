{
  "title": "写出后向差分方程",
  "description": "西安邮电大学 2021 · 第六题(4) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(4)

某 LTI 离散系统的系统框图如图所示。

（1）求该系统的系统函数 \(H(z)\)。

（2）求该系统的单位序列响应 \(h(k)\)。

（3）求该系统的单位阶跃响应 \(g(k)\)。

（4）写出该系统的后向差分方程。

（5）状态变量设置如图 3 所示，写出该系统矩阵形式的状态方程和输出方程。

![题图](/images/signal819/diagrams/24-36.svg)

**本题各问**　[二阶延迟结构的系统函数](/wiki/basics/signal-processing/paper-24-36/)　·　[单位序列响应的两种衰减率](/wiki/basics/signal-processing/paper-24-37/)　·　[阶跃响应要累计到当前拍](/wiki/basics/signal-processing/paper-24-38/)　·　**写出后向差分方程**　·　[两级延迟的矩阵状态更新](/wiki/basics/signal-processing/paper-24-40/)　·　[输出矩阵的直通系数](/wiki/basics/signal-processing/paper-24-41/)

## 解题过程

**本问**　写出后向差分方程

系统

\[
H=(5-z^{-1})/(1-5z^{-1}/6+z^{-2}/6)
\]

求后向差分式。

**第 1 步**　将分子乘输入，分母乘输出，先写成不含分式的一行。

\[
Y-\tfrac56 z^{-1}Y+\tfrac16z^{-2}Y=5F-z^{-1}F
\]

逐项核对，右边只有当前和前一拍的输入项。

**第 2 步**　交叉相乘，将负一次幂换成上一拍、负二次幂换成上两拍。

**第 3 步**　输出项统一写在左侧。

## 作答

\[
\begin{aligned}&y[k]-\tfrac56y[k-1]+\tfrac16y[k-2]\\&\quad =5f[k]-f[k-1].\end{aligned}
\]

 对常输入一令三拍输出相等，可得稳态十二。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-38/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-40/)
