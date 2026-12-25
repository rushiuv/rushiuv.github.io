{
  "title": "两次正弦混频后的实谱",
  "description": "清华大学 2022 · 第五题⑥ · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第五题⑥

已知 \(x(t)\) 的频谱图如图（a）所示，系统如图（b）所示，画出系统中七个点的频域图，其中 \(\omega_c\gg\omega_m\)，\(H(j\omega)\) 为理想低通滤波器，截止频率为

\[
\frac{\omega_m}2
\]

![题图](/images/signal819/diagrams/18-40.svg)

**本题各问**　[梯形谱乘余弦后的重叠区](/wiki/basics/signal-processing/paper-18-40/)　·　[上路低通截出的中心谱](/wiki/basics/signal-processing/paper-18-41/)　·　[上路第二次余弦搬移](/wiki/basics/signal-processing/paper-18-42/)　·　[正弦支路的虚谱符号](/wiki/basics/signal-processing/paper-18-43/)　·　[下路低通保留纯虚直线](/wiki/basics/signal-processing/paper-18-44/)　·　**两次正弦混频后的实谱**　·　[两路相加怎样合成上边带](/wiki/basics/signal-processing/paper-18-46/)

## 解题过程

**本问**　两次正弦混频后的实谱

已知 \(X_5=-j\omega/(2a)\) 限于 \([-a,a]\)，再乘 \(\sin(ct)\)，\(c=\omega_c+a\gg a\)，画频谱。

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
X_6=[X_5(\omega-c)-X_5(\omega+c)]/(2j).
\]

 在正带只有第一项，令 \(v=\omega-c\)，得到 \(-v/(4a)\)。

**第 3 步**　负带按实偶对称镜像。

![两次正弦混频后的实谱](/images/signal819/papers/paper-18-45.svg)

## 作答

正带从正四分之一降到负四分之一，过中心为零。负带从负四分之一升到正四分之一。此处画有符号实部，不能取绝对值再相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-44/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-46/)
