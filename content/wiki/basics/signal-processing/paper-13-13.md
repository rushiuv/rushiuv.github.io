{
  "title": "正交混频合成带通",
  "description": "华南理工大学 2021 · 第六题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(1)

已知某系统框图如下，其中 \(H_1(j\omega)\) 是幅值为 1，截止频率为 \(\omega_c\) 的低通滤波器，且 \(\omega_0>\omega_c\)。

（1）分析图示系统的滤波特性。

（2）系统能否实现无失真传输？请说明理由。

![题图](/images/signal819/diagrams/13-13.svg)

**本题各问**　**正交混频合成带通**　·　[带通系统何时能保留波形](/wiki/basics/signal-processing/paper-13-14/)

## 解题过程

**本问**　正交混频合成带通

输入分别乘 \(\cos\omega_0t\) 和 \(\sin\omega_0t\)，经过相同单位增益低通 \(H_1\) 后各乘原本振再相加。截止 \(\omega_c<\omega_0\)，求特性。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　在卷积积分中，两个支路的内外乘子相加为

\[
\cos(\omega_0(t-\tau))
\]

故总冲激响应等于 \(h_1(t)\cos\omega_0t\)。

**第 3 步**

\[
H(\omega)=\tfrac12[H_1(\omega-\omega_0)+H_1(\omega+\omega_0)]
\]

## 作答

两块不重叠的通带中心在 \(\pm\omega_0\)，各宽 \(2\omega_c\)、增益二分之一。正交相加消掉了二倍频搬移项。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-12/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-14/)
