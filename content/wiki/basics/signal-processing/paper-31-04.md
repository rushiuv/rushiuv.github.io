{
  "title": "与冲激导数卷积的子系统",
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

**本题各问**　**与冲激导数卷积的子系统**　·　[与单位阶跃卷积的子系统](/wiki/basics/signal-processing/paper-31-04b/)　·　[时乘与微分的次序差](/wiki/basics/signal-processing/paper-31-05/)　·　[负矩形经过积分器](/wiki/basics/signal-processing/paper-31-06/)

## 解题过程

**本问**　与冲激导数卷积的子系统

第一子系统的冲激响应为 \(h_1=\delta'(t)\)，说明它对输入做了什么。

**第 1 步**　用分布导数的卷积性质，\(f*\delta'=f'\)。再按乘积求导展开另一条支路。

\[
(tf)'=f+tf'
\]

因此两路含导数的部分在相减时抵消，即使门函数边沿有冲激也成立。

**第 2 步**　卷积与求导可以交换。

**第 3 步**　先与单位冲激卷积会保留输入，再对结果求导即得

\[
f*\delta'=\frac{d}{dt}(f*\delta)=f'(t)
\]

## 作答

该子系统是理想微分器。若输入有跳跃，微分结果包含对应的冲激，不能只对平滑片段求导。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-03/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-04b/)
