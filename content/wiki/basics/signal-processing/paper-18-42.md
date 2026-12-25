{
  "title": "上路第二次余弦搬移",
  "description": "清华大学 2022 · 第五题③ · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第五题③

已知 \(x(t)\) 的频谱图如图（a）所示，系统如图（b）所示，画出系统中七个点的频域图，其中 \(\omega_c\gg\omega_m\)，\(H(j\omega)\) 为理想低通滤波器，截止频率为

\[
\frac{\omega_m}2
\]

![题图](/images/signal819/diagrams/18-40.svg)

**本题各问**　[梯形谱乘余弦后的重叠区](/wiki/basics/signal-processing/paper-18-40/)　·　[上路低通截出的中心谱](/wiki/basics/signal-processing/paper-18-41/)　·　**上路第二次余弦搬移**　·　[正弦支路的虚谱符号](/wiki/basics/signal-processing/paper-18-43/)　·　[下路低通保留纯虚直线](/wiki/basics/signal-processing/paper-18-44/)　·　[两次正弦混频后的实谱](/wiki/basics/signal-processing/paper-18-45/)　·　[两路相加怎样合成上边带](/wiki/basics/signal-processing/paper-18-46/)

## 解题过程

**本问**　上路第二次余弦搬移

基带谱 \(X_2=1-|\omega|/(2a)\) 限于 \([-a,a]\)，其中 \(a=\omega_m/2\)。乘 \(\cos(ct)\)，\(c=\omega_c+a\) 且载频远高于带宽，画谱。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**

\[
X_3=[X_2(\omega-c)+X_2(\omega+c)]/2.
\]

 两副本远离。

**第 3 步**　正带令 \(v=\omega-c\)，得到 \(1/2-|v|/(4a)\)。

![上路第二次余弦搬移](/images/signal819/papers/paper-18-42.svg)

## 作答

在 \(c-a,c,c+a\) 高度依次为四分之一、二分之一、四分之一，负带镜像，其他处零。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-41/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-43/)
