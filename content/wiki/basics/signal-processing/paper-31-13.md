{
  "title": "因果前向通路的两个时间常数",
  "description": "中南大学 2021 · 第五题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(1)

某因果 LTI 系统，如下图所示，其中子系统的系统函数为

\[
H_1(s)=\frac1{s^2+4s+3}
\]

求

（1）该子系统的单位冲激响应 \(h_1(t)\)。

（2）求该系统的微分方程。

（3）当常数 \(k\) 满足什么条件时，系统稳定。

![题图](/images/signal819/diagrams/31-13.svg)

**本题各问**　**因果前向通路的两个时间常数**　·　[负反馈如何改写微分方程](/wiki/basics/signal-processing/paper-31-14/)　·　[二阶闭环的反馈增益范围](/wiki/basics/signal-processing/paper-31-15/)

## 解题过程

**本问**　因果前向通路的两个时间常数

前向子系统 \(H_1=1/(s^2+4s+3)\)，求其冲激响应。

**第 1 步**　先分解前向通道分母。

\[
s^2+4s+3=(s+1)(s+3)
\]

设分子常数分别为 \(A,B\)，通分得 \(A+B=0\)，\(3A+B=1\)。相减即得 \(2A=1\)。

**第 2 步**　分母因式为 \((s+1)(s+3)\)，简单极点留数分别为半与负半。

**第 3 步**　因果时两个指数都取右边。

**第 4 步**

\[
h_1=\tfrac12(e^{-t}-e^{-3t})u(t)
\]

## 作答

面积为三分之一，与 \(H_1(0)\) 相等。第二个指数的衰减率由负三极点决定。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-12/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-14/)
