{
  "title": "正弦抽样核调制后的矩形频谱",
  "description": "西安理工大学 2020 · 第6题(b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第6题(b)

如图 4 所示的调幅系统，当输入 \(f(t)\) 和载频信号 \(s(t)\) 加到乘法器后，其输出 \(y(t)=f(t)\cdot s(t)\)，请问该系统是线性的吗？如果

\[
f(t)=\frac{\sin t}{t}
\]

\(s(t)=\cos(3t)\)，请画出 \(y(t)\) 的频谱图。

![题图](/images/signal819/diagrams/23-10.svg)

**本题各问**　[乘法器算不算线性系统](/wiki/basics/signal-processing/paper-23-10/)　·　**正弦抽样核调制后的矩形频谱**

## 解题过程

**本问**　正弦抽样核调制后的矩形频谱

\(f(t)=\sin t/t\)，载波 \(s(t)=\cos3t\)，求乘积的频谱并画图。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　基带谱是高度 \(\pi\)、半宽 1 的矩形。

**第 3 步**　余弦分成正负频率指数，每支幅度一半，原矩形分别移向正负 3。

**第 4 步**

\[
Y(\omega)=\tfrac12[F(\omega-3)+F(\omega+3)]
\]

![正弦抽样核调制后的矩形频谱](/images/signal819/papers/paper-23-11.svg)

## 作答

在 −4 至 −2、2 至 4 各画高 \(\pi/2\) 的矩形，带外归零。两块面积之和为 \(2\pi\)，反演零点得到 1。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-10/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-12/)
