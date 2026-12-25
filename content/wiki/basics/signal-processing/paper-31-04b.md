{
  "title": "与单位阶跃卷积的子系统",
  "description": "中南大学 2021 · 第二题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第二题(1)

已知某系统由若干个子系统、加法器和乘法器组成，如下图所示，其中子系统 1 和 2 单位冲激响应分别为 \(h_1(t)=\delta'(t)\)，

\[
h_2(t)=\varepsilon(t)
\]

已知输入信号为门函数 \(g_\tau(t)\)，其中 \(\tau=1\)。求

（1）子系统 1 和子系统 2 的功能分别是什么？

（2）虚线框的冲激响应 \(h(t)\)。

（3）系统的输出 \(y(t)\)。

![题图](/images/signal819/diagrams/31-04.svg)

**本题各问**　[与冲激导数卷积的子系统](/wiki/basics/signal-processing/paper-31-04/)　·　**与单位阶跃卷积的子系统**　·　[时乘与微分的次序差](/wiki/basics/signal-processing/paper-31-05/)　·　[负矩形经过积分器](/wiki/basics/signal-processing/paper-31-06/)

## 解题过程

**本问**　与单位阶跃卷积的子系统

第二子系统的冲激响应为 \(h_2=u(t)\)，说明它对输入做了什么。

**第 1 步**　从冲激响应出发写零状态卷积

\[
y(t)=\int_{-\infty}^{\infty}f(\tau)h_2(t-\tau)d\tau
\]

代入 \(h_2=u\)，再根据阶跃截断积分区间。

**第 2 步**　在卷积积分中，乘子 \(u(t-\tau)\) 只让 \(\tau\le t\) 的时刻通过，故每次输出都把过去到现在的输入累加起来。

**第 3 步**

\[
y(t)=\int_{-\infty}^{t}f(\tau)d\tau
\]

## 作答

该子系统是理想积分器。当有限宽脉冲结束后，输出继续保持已经累积的面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-04/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-05/)
