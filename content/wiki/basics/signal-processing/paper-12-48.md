{
  "title": "单位圆外极点如何导致不稳定",
  "description": "华北电力大学 2021 · 第四题第6小题(4) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第6小题(4)

线性时不变离散系统结构如图所示。

（1）写出该系统的差分方程。（2）求系统系数 \(H(z)\)。（3）求该系统的单位响应 \(h(n)\)。（4）该系统是否稳定？说明原因。（5）画出系统的零极点图。

![题图](/images/signal819/diagrams/12-45.svg)

**本题各问**　[由两级延迟读出递推式](/wiki/basics/signal-processing/paper-12-45/)　·　[把递推式改写成分式](/wiki/basics/signal-processing/paper-12-46/)　·　[等阶离散传递函数的直接项](/wiki/basics/signal-processing/paper-12-47/)　·　**单位圆外极点如何导致不稳定**　·　[两个实零点与两个实极点](/wiki/basics/signal-processing/paper-12-49/)

## 解题过程

**本问**　单位圆外极点如何导致不稳定

用延迟器实现的因果

\[
H=(z^2-3)/[(z-2)(z-3)]
\]

 是否稳定？

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　分子在二、三均非零，两个极点无法消去。

**第 3 步**　因果收敛域为 \(|z|>3\)，不含单位圆。

**第 4 步**　右边脉冲响应有增长最快的 \(2\cdot3^n\) 分量。

## 作答

不稳定。即使只输入一次单位样值，也会激发持续增长，已经构成有界输入导致无界输出的反例。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-47/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-49/)
