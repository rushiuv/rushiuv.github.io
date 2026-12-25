{
  "title": "带通系统何时能保留波形",
  "description": "华南理工大学 2021 · 第六题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(2)

已知某系统框图如下，其中 \(H_1(j\omega)\) 是幅值为 1，截止频率为 \(\omega_c\) 的低通滤波器，且 \(\omega_0>\omega_c\)。

（1）分析图示系统的滤波特性。

（2）系统能否实现无失真传输？请说明理由。

![题图](/images/signal819/diagrams/13-13.svg)

**本题各问**　[正交混频合成带通](/wiki/basics/signal-processing/paper-13-13/)　·　**带通系统何时能保留波形**

## 解题过程

**本问**　带通系统何时能保留波形

正交混频合成的系统只在

\[
||\omega|-\omega_0|<\omega_c
\]

 有二分之一实增益，问能否无失真传输。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　无失真要求在输入频谱覆盖范围内 \(H=Ae^{-j\omega t_0}\)。

**第 3 步**　如果输入含阻带成分，滤波会丢掉它们，固定衰减与延迟无法解释这种变化。

## 作答

对任意输入不能保证。若输入全部落在这两块平坦通带内，则 \(y=x/2\)，只衰减、不变形。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-13/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-15/)
