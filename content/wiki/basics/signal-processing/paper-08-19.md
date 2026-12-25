{
  "title": "同步解调的低通截止范围",
  "description": "广东工业大学 2021 · 第四题第1小题(2) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第四题第1小题(2)

正弦幅度调制和解调系统示意图如下。

（1）求解 \(w(t)\)。若 \(x(t)\) 的频谱 \(X(j\omega)\) 如下图，画出 \(W(j\omega)\) 的频谱图。

（2）试确定图中理想低通滤波器 \(H(j\omega)\) 的截止频率 \(\omega_1\)、载波频率 \(\omega_c\) 和 \(\omega_M\) 之间的关系，使得该低通滤波器的输出等于原信号 \(x(t)\)。

![题图](/images/signal819/diagrams/08-18.svg)

**本题各问**　[连续两次乘同一载波的三块频谱](/wiki/basics/signal-processing/paper-08-18/)　·　**同步解调的低通截止范围**

## 解题过程

**本问**　同步解调的低通截止范围

原基带宽 \(\omega_M\)，两次同频余弦相乘后通过增益 2、截止 \(\omega_1\) 的低通，怎样无失真恢复原信号？

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　中央谱高度减半，增益 2 可恢复。

**第 3 步**　通带必须容纳整个基带，因此下界是 \(\omega_M\)。

**第 4 步**　最近一份搬移谱中心在 \(2\omega_c\)，其左缘就是低通应避开的频率。

## 作答

\[
\omega_M\le\omega_1<2\omega_c-\omega_M
\]

留有分隔带需要 \(\omega_c>\omega_M\)。只有理想三角谱端点为零时才可讨论恰好相接。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-18/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-20/)
