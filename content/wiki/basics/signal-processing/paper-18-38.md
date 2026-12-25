{
  "title": "冲激响应有界是否足够",
  "description": "清华大学 2022 · 第四题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题(3)

如图所示框图中，已知 \(h_1(t)\) 为 \(u(t)\)，

\[
H_2(j\omega)=\frac1{2(j\omega+2)}+\frac1{2(j\omega)}+\frac\pi2\delta(\omega)
\]

\[
H_3(s)=\frac{s^2+1}{s^2(s+1)(s+2)}
\]

（1）求系统函数 \(H(s)\)。（2）求 \(h(t)\)。（3）判断系统是否 BIBO 稳定。（4）根据系统函数零、极点分析系统函数的幅频特性。

![题图](/images/signal819/diagrams/18-36.svg)

**本题各问**　[含直流冲激的传递支路](/wiki/basics/signal-processing/paper-18-36/)　·　[三个简单极点的留数](/wiki/basics/signal-processing/paper-18-37/)　·　**冲激响应有界是否足够**　·　[从极点距离读出低频增强](/wiki/basics/signal-processing/paper-18-39/)

## 解题过程

**本问**　冲激响应有界是否足够

判断因果 \(H=2/[s(s+1)(s+2)]\) 的 BIBO 稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　系统有原点极点，冲激响应 \((1-e^{-t})^2u(t)\) 的绝对积分发散。

**第 3 步**　用有界阶跃测试，积分后正时间输出为

\[
t-3/2+2e^{-t}-e^{-2t}/2
\]

随时间增长。

## 作答

不稳定。冲激响应本身趋于常数，仍会让持续输入不断累积。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-37/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-39/)
