{
  "title": "正弦支路的虚谱符号",
  "description": "清华大学 2022 · 第五题④ · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第五题④

已知 \(x(t)\) 的频谱图如图（a）所示，系统如图（b）所示，画出系统中七个点的频域图，其中 \(\omega_c\gg\omega_m\)，\(H(j\omega)\) 为理想低通滤波器，截止频率为

\[
\frac{\omega_m}2
\]

![题图](/images/signal819/diagrams/18-40.svg)

**本题各问**　[梯形谱乘余弦后的重叠区](/wiki/basics/signal-processing/paper-18-40/)　·　[上路低通截出的中心谱](/wiki/basics/signal-processing/paper-18-41/)　·　[上路第二次余弦搬移](/wiki/basics/signal-processing/paper-18-42/)　·　**正弦支路的虚谱符号**　·　[下路低通保留纯虚直线](/wiki/basics/signal-processing/paper-18-44/)　·　[两次正弦混频后的实谱](/wiki/basics/signal-processing/paper-18-45/)　·　[两路相加怎样合成上边带](/wiki/basics/signal-processing/paper-18-46/)

## 解题过程

**本问**　正弦支路的虚谱符号

原梯形谱在 \(|\omega|\le a\) 高一，至 \(2a\) 降零。下路乘 \(\sin(at)\)，求幅相图。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　正弦对应两移位副本相减再除以 \(2j\)。

**第 3 步**

\[
X_4=[X(\omega-a)-X(\omega+a)]/(2j).
\]

 在正轴右移副本较大，结果为负虚，负轴反号。

## 作答

正轴幅度经

\[
(0,0),(a,1/2),(2a,1/2),(3a,0)
\]

负侧镜像。正频相位 \(-\pi/2\)，负频 \(+\pi/2\)，零点无相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-42/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-44/)
