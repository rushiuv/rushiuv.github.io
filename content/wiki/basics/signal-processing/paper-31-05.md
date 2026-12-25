{
  "title": "时乘与微分的次序差",
  "description": "中南大学 2021 · 第二题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第二题(2)

已知某系统由若干个子系统、加法器和乘法器组成，如下图所示，其中子系统 1 和 2 单位冲激响应分别为 \(h_1(t)=\delta'(t)\)，

\[
h_2(t)=\varepsilon(t)
\]

已知输入信号为门函数 \(g_\tau(t)\)，其中 \(\tau=1\)。求

（1）子系统 1 和子系统 2 的功能分别是什么？

（2）虚线框的冲激响应 \(h(t)\)。

（3）系统的输出 \(y(t)\)。

![题图](/images/signal819/diagrams/31-04.svg)

**本题各问**　[与冲激导数卷积的子系统](/wiki/basics/signal-processing/paper-31-04/)　·　[与单位阶跃卷积的子系统](/wiki/basics/signal-processing/paper-31-04b/)　·　**时乘与微分的次序差**　·　[负矩形经过积分器](/wiki/basics/signal-processing/paper-31-06/)

## 解题过程

**本问**　时乘与微分的次序差

虚线框上路将输入 \(f\) 先微分再乘 \(t\)，下路先乘 \(t\) 再微分并取负，两路相加，求等效冲激响应。

**第 1 步**　用分布导数的卷积性质，\(f*\delta'=f'\)。再按乘积求导展开另一条支路。

\[
(tf)'=f+tf'
\]

因此两路含导数的部分在相减时抵消，即使门函数边沿有冲激也成立。

**第 2 步**　上路为 \(tf'\)，下路的微分同时作用在时间因子与输入上。

**第 3 步**　乘积求导得 \((tf)'=f+tf'\)，故两路的导数项完全抵消。

**第 4 步**

\[
tf'-(tf)'=-f,\qquad h=-\delta(t)
\]

## 作答

虽然单独乘时间因子是时变运算，合成后却等价于固定负单位增益。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-04b/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-06/)
