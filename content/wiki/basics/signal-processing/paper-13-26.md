{
  "title": "反馈权重稳定范围",
  "description": "华南理工大学 2021 · 第十题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题(2)

已知某离散时间系统的框图如下图所示。

（1）求系统函数 \(H(z)\)。（2）\(k\) 取何值时，系统 \(H(z)\) 是稳定的？（3）当 \(k=1\) 时，画出 \(H(z)\) 的零极点图，并求其收敛域。（4）当 \(k=1\) 时，求系统的差分方程。（5）设 \(x(n)=(\frac23)^n\)，求 \(y(n)\)。

![题图](/images/signal819/diagrams/13-25.svg)

**本题各问**　[共享一个延时的前馈与反馈](/wiki/basics/signal-processing/paper-13-25/)　·　**反馈权重稳定范围**　·　[一阶因果系统的零极点图](/wiki/basics/signal-processing/paper-13-27/)　·　[从一阶有理式还原递推](/wiki/basics/signal-processing/paper-13-28/)　·　[双边指数是系统的特征序列](/wiki/basics/signal-processing/paper-13-29/)

## 解题过程

**本问**　反馈权重稳定范围

因果

\[
H(z)=(1-kz^{-1}/4)/(1+kz^{-1}/3)
\]

实数 \(k\) 如何取值才能稳定？

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　反馈每拍乘 \(-k/3\)。

**第 3 步**　极点在 \(-k/3\)，非零 \(k\) 时不能和零点 \(k/4\) 抵消。

**第 4 步**　因果稳定要求单位圆在外部收敛域内。

**第 5 步**

\[
|-k/3|<1\iff -3<k<3
\]

## 作答

边界会出现不衰减的交替或恒定尾项。零增益时为直通，也在稳定范围内。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-25/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-27/)
