{
  "title": "共轭相除的相位",
  "description": "天津大学 2021 · 第一题第10小题(1b) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第10小题(1b)

（1）在 LTI 系统中

\[
H(j\omega)=\frac{a-j\omega}{a+j\omega}
\]

\(a>0\)，求 \(H(j\omega)\) 的模、相位，并计算该系统的单位冲激响应。

（2）当 \(a=1\) 时，输入

\[
x(t)=\cos(t/\sqrt3)+\cos t+\cos(\sqrt3t)
\]

求输出。

**本题各问**　[一阶全通的模](/wiki/basics/signal-processing/paper-21-34/)　·　**共轭相除的相位**　·　[全通系统的瞬时冲激](/wiki/basics/signal-processing/paper-21-36/)　·　[三个频率分别产生不同相移](/wiki/basics/signal-processing/paper-21-37/)

## 解题过程

**本问**　共轭相除的相位

设

\[
H=(a-j\omega)/(a+j\omega),a>0
\]

求相频特性。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　正实部使分母辐角为 \(\arctan(\omega/a)\)，分子辐角正好相反。

**第 3 步**　复数相除时角度相减。

## 作答

\[
\phi=-2\arctan(\omega/a).
\]

 在 \(\omega=a\) 时相位为 \(-\pi/2\)，正负频率相位互为相反数。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-34/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-36/)
