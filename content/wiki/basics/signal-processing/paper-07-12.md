{
  "title": "正弦调制的矩形边带",
  "description": "福州大学 2021 · 第四题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第1小题

已知系统框图如图所示，\(H(\omega)\) 的幅频、相频响应如图所示，

\[
e(t)=\frac1\pi\mathrm{Sa}(3t)
\]

\(s(t)=\cos(2000t)\)，求（1）\(f_1(t)\) 的傅里叶变换。（2）\(y(t)\)。

![题图](/images/signal819/diagrams/07-12.svg)

**本题各问**　**正弦调制的矩形边带**　·　[带通滤波只延迟包络](/wiki/basics/signal-processing/paper-07-13/)

## 解题过程

**本问**　正弦调制的矩形边带

\[
e(t)=\mathrm{Sa}(3t)/\pi
\]

 与 \(\cos(2000t)\) 相乘，

\[
\mathrm{Sa}(x)=\sin x/x
\]

求乘积 \(f_s\) 的频谱。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　记 \(G_a(v)\) 为 \(|v|<a\) 时取一、外部为零的矩形。

**第 3 步**　由矩形逆变换，原谱为 \(G_3(\omega)/3\)。

**第 4 步**　余弦拆成两个系数各半的复指数。

**第 5 步**

\[
F_s(\omega)=\tfrac16[G_3(\omega-2000)+G_3(\omega+2000)]
\]

## 作答

每侧宽六、高六分之一。正频带为 \(1997\) 到 \(2003\)，另一侧镜像。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-11/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-13/)
