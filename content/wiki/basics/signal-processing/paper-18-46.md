{
  "title": "两路相加怎样合成上边带",
  "description": "清华大学 2022 · 第五题⑦ · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第五题⑦

已知 \(x(t)\) 的频谱图如图（a）所示，系统如图（b）所示，画出系统中七个点的频域图，其中 \(\omega_c\gg\omega_m\)，\(H(j\omega)\) 为理想低通滤波器，截止频率为

\[
\frac{\omega_m}2
\]

![题图](/images/signal819/diagrams/18-40.svg)

**本题各问**　[梯形谱乘余弦后的重叠区](/wiki/basics/signal-processing/paper-18-40/)　·　[上路低通截出的中心谱](/wiki/basics/signal-processing/paper-18-41/)　·　[上路第二次余弦搬移](/wiki/basics/signal-processing/paper-18-42/)　·　[正弦支路的虚谱符号](/wiki/basics/signal-processing/paper-18-43/)　·　[下路低通保留纯虚直线](/wiki/basics/signal-processing/paper-18-44/)　·　[两次正弦混频后的实谱](/wiki/basics/signal-processing/paper-18-45/)　·　**两路相加怎样合成上边带**

## 解题过程

**本问**　两路相加怎样合成上边带

令

\[
a=\omega_m/2,c=\omega_c+a
\]

在正带 \(|v|<a,v=\omega-c\)，上路为 \(1/2-|v|/(4a)\)，下路为 \(-v/(4a)\)，负侧镜像。求合成谱。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　相加得到 \(1/2-(|v|+v)/(4a)\)。

**第 3 步**　当 \(v<0\) 线性部分抵消，成为常数半。

**第 4 步**　当 \(v>0\) 两路斜率相加，降到零。

## 作答

正侧从 \(\omega_c\) 到 \(\omega_c+a\) 平顶半高，再到 \(\omega_c+2a\) 降零。负频镜像，得到上边带。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-45/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-47/)
