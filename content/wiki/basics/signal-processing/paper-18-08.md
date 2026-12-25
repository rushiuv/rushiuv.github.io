{
  "title": "偏移三角脉冲调制时的相位",
  "description": "清华大学 2022 · 第一题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第8小题

已知 \(f(t)\) 图像如图所示，求 \(f(t)\cos\omega_0t\) 的傅里叶变换＿＿。

![题图](/images/signal819/diagrams/18-08.svg)

## 解题过程

三角脉冲从零到 \(\tau\)，中心峰高 \(E\)。求乘 \(\cos\omega_0t\) 后的谱。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　两个宽 \(\tau/2\) 的单位门卷积产生居中三角，乘 \(2E/\tau\) 后再平移半个脉宽。

**第 3 步**　记

\[
\mathrm{Sa}(v)=\sin v/v
\]

则

\[
F(\omega)=\tfrac{E\tau}2\mathrm{Sa}^2(\omega\tau/4)e^{-j\omega\tau/2}.
\]

## 作答

\[
Y=[F(\omega-\omega_0)+F(\omega+\omega_0)]/2.
\]

 要把完整复谱搬移，相位中的频率也需平移。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-07/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-09/)
