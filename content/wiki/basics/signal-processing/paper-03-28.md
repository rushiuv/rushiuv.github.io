{
  "title": "两个衰减项的极点与稳定性",
  "description": "北京交通大学 2017 · 第三题第4小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第4小题(1)

已知某连续时间 LTI 系统的冲激响应

\[
h(t)=(3e^{-t}-2e^{-3t})u(t)
\]

（1）计算系统函数 \(H(s)\)，并判断系统是否因果、是否稳定。

（2）写出描述该系统的微分方程。

（3）画出其直接型模拟框图。

**本题各问**　**两个衰减项的极点与稳定性**　·　[由冲激响应还原微分方程](/wiki/basics/signal-processing/paper-03-29/)　·　[两个积分器实现二阶系统](/wiki/basics/signal-processing/paper-03-30/)

## 解题过程

**本问**　两个衰减项的极点与稳定性

系统

\[
h(t)=(3e^{-t}-2e^{-3t})u(t)
\]

求系统函数、因果性和稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　阶跃限定右边信号，逐项积分后取收敛域交集。

**第 3 步**

\[
H(s)=\frac3{s+1}-\frac2{s+3}=\frac{s+7}{(s+1)(s+3)}.
\]

 收敛域为 \(\Re s>-1\)，包括整条虚轴，且负时间响应为零。

## 作答

系统因果且稳定。直接估计绝对积分不超过 \(3+2/3\)，也可独立证明稳定性。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-27/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-29/)
