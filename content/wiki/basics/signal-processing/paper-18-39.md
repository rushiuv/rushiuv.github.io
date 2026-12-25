{
  "title": "从极点距离读出低频增强",
  "description": "清华大学 2022 · 第四题(4) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题(4)

如图所示框图中，已知 \(h_1(t)\) 为 \(u(t)\)，

\[
H_2(j\omega)=\frac1{2(j\omega+2)}+\frac1{2(j\omega)}+\frac\pi2\delta(\omega)
\]

\[
H_3(s)=\frac{s^2+1}{s^2(s+1)(s+2)}
\]

（1）求系统函数 \(H(s)\)。（2）求 \(h(t)\)。（3）判断系统是否 BIBO 稳定。（4）根据系统函数零、极点分析系统函数的幅频特性。

![题图](/images/signal819/diagrams/18-36.svg)

**本题各问**　[含直流冲激的传递支路](/wiki/basics/signal-processing/paper-18-36/)　·　[三个简单极点的留数](/wiki/basics/signal-processing/paper-18-37/)　·　[冲激响应有界是否足够](/wiki/basics/signal-processing/paper-18-38/)　·　**从极点距离读出低频增强**

## 解题过程

**本问**　从极点距离读出低频增强

分析 \(H=2/[s(s+1)(s+2)]\) 的幅频趋势。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　将虚轴上的频率点到零、负一、负二三个极点的距离相乘。

**第 3 步**　得到非零频率下的形式幅值

\[
\frac2{|\omega|\sqrt{1+\omega^2}\sqrt{4+\omega^2}}.
\]

 没有有限零点抵消分母。

## 作答

随绝对频率增加单调下降，高频按三次反比减弱。零频发散，因此只有低通趋势，不是直流增益有限的稳定低通。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-38/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-40/)
