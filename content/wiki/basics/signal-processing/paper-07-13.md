{
  "title": "带通滤波只延迟包络",
  "description": "福州大学 2021 · 第四题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第2小题

已知系统框图如图所示，\(H(\omega)\) 的幅频、相频响应如图所示，

\[
e(t)=\frac1\pi\mathrm{Sa}(3t)
\]

\(s(t)=\cos(2000t)\)，求（1）\(f_1(t)\) 的傅里叶变换。（2）\(y(t)\)。

![题图](/images/signal819/diagrams/07-12.svg)

**本题各问**　[正弦调制的矩形边带](/wiki/basics/signal-processing/paper-07-12/)　·　**带通滤波只延迟包络**

## 解题过程

**本问**　带通滤波只延迟包络

输入

\[
\mathrm{Sa}(3t)\cos(2000t)/\pi
\]

系统只在 \(|\omega\mp2000|<2\) 两带内增益为一，相位分别为 \(-(\omega\mp2000)\)，求输出。

**第 1 步**　余弦调制把宽度有限的矩形谱分别送到正负 2000 附近。以正频带为例，原支撑为 1997 到 2003，题图的通带只保留 1998 到 2002。对负频率作镜像后，再读两段的线性相位。

**第 2 步**　输入两侧矩形谱高六分之一、半宽三。

**第 3 步**　滤波把半宽改成二。

**第 4 步**　在各带令 \(v=\omega\mp2000\)，相位因子为 \(e^{-jv}\)，故基带包络延时一秒，随后再乘各自载波。

**第 5 步**

\[
y(t)=\frac{2}{3\pi}\mathrm{Sa}(2(t-1))\cos(2000t)
\]

## 作答

相位斜率为负，包络应右移。两处带中心相位都为零，不能将载波也替换为延迟一秒的余弦。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-12/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-14/)
