{
  "title": "双边衰减包络的余弦调制",
  "description": "中国石油大学 2021 · 第四题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(2)

计算下列题目。

（1）

\[
\mathcal F[te^{-j2t}\sin(4t)]
\]

（2）

\[
\mathcal F[e^{-3|t|}\cos(2t)]
\]

（3）

\[
\mathcal F[\frac{\sin[3\pi(t-2)]}{\pi(t-2)}]
\]

（4）已知

\[
f(t)\leftrightarrow F(j\omega)
\]

计算

\[
\mathcal F[(t+2)\cdot f(t+2)]
\]

**本题各问**　[复指数调制与冲激导数](/wiki/basics/signal-processing/paper-30-15/)　·　**双边衰减包络的余弦调制**　·　[延迟抽样函数的矩形谱](/wiki/basics/signal-processing/paper-30-17/)　·　[整体超前与频域求导的先后](/wiki/basics/signal-processing/paper-30-18/)

## 解题过程

**本问**　双边衰减包络的余弦调制

求 \(e^{-3|t|}\cos(2t)\) 的傅里叶变换。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　把包络沿零点拆开积分，右半得 \(1/(3+j\omega)\)，左半得 \(1/(3-j\omega)\)，相加为 \(6/(9+\omega^2)\)。

**第 3 步**　乘余弦把它复制到正负 2，各占一半。

## 作答

\[
X=\frac3{9+(\omega-2)^2}+\frac3{9+(\omega+2)^2}
\]

信号实偶，结果也应实偶。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-15/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-17/)
