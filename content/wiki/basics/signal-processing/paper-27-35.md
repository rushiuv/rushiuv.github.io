{
  "title": "两个衰减模态与稳定性",
  "description": "长安大学 2021 · 第四题第4小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(2)

某 LTI 离散时间系统可由如下差分方程描述

\[
\begin{aligned}&y(k)+ay(k-1)+by(k-2)\\&\quad =f(k)+cf(k-1)\end{aligned}
\]

（1）当 \(z=0.65\) 是系统的一阶零点，\(z_1=0.3\)、\(z_2=0.5\) 是系统的两个极点时，求 \(H(z)\)，并求出 \(a,b,c\) 的值。

（2）求该系统的 \(h(k)\)，并判断稳定性。

（3）当输入

\[
f(k)=\delta(k)-2\delta(k-1)
\]

 时，求系统的零状态响应。

**本题各问**　[由零极点还原递推系数](/wiki/basics/signal-processing/paper-27-34/)　·　**两个衰减模态与稳定性**　·　[用两个冲激直接合成响应](/wiki/basics/signal-processing/paper-27-36/)

## 解题过程

**本问**　两个衰减模态与稳定性

因果系统

\[
H(z)=z(z-0.65)/[(z-0.3)(z-0.5)]
\]

求单位样值响应并判断稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　把 \(H/z\) 拆为两个一阶分式。

**第 3 步**　在两极点分别代入去因子后的式子得到 \(1.75,-0.75\)。

**第 4 步**　因果条件要求取右边序列，收敛域为 \(|z|>0.5\)。

![两个衰减模态与稳定性](/images/signal819/papers/paper-27-35.svg)

## 作答

\[
h[k]=(1.75\cdot0.3^k-0.75\cdot0.5^k)u[k]
\]

两项均绝对可和，系统稳定，首样值为 1。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-34/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-36/)
