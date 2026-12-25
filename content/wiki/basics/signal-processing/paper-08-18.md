{
  "title": "连续两次乘同一载波的三块频谱",
  "description": "广东工业大学 2021 · 第四题第1小题(1) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第四题第1小题(1)

正弦幅度调制和解调系统示意图如下。

（1）求解 \(w(t)\)。若 \(x(t)\) 的频谱 \(X(j\omega)\) 如下图，画出 \(W(j\omega)\) 的频谱图。

（2）试确定图中理想低通滤波器 \(H(j\omega)\) 的截止频率 \(\omega_1\)、载波频率 \(\omega_c\) 和 \(\omega_M\) 之间的关系，使得该低通滤波器的输出等于原信号 \(x(t)\)。

![题图](/images/signal819/diagrams/08-18.svg)

**本题各问**　**连续两次乘同一载波的三块频谱**　·　[同步解调的低通截止范围](/wiki/basics/signal-processing/paper-08-19/)

## 解题过程

**本问**　连续两次乘同一载波的三块频谱

原谱以原点为中心、高 1、半宽 \(\omega_M\) 的三角形。信号连续两次乘 \(\cos\omega_ct\)，求低通前频谱及图形。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　平方余弦等于直流一半与二倍频余弦一半之和。

**第 3 步**　后者再分为两个复指数，每份只占四分之一。

**第 4 步**

\[
\begin{aligned}&W(\omega)=\tfrac12X(\omega)\\&\quad +\tfrac14[X(\omega-2\omega_c)+X(\omega+2\omega_c)]\end{aligned}
\]

![解答图](/images/signal819/diagrams/ans-08-18.svg)

## 作答

画三个等宽三角形，中心在

\[
-2\omega_c,0,2\omega_c
\]

峰值分别为 0.25、0.5、0.25。若谱有重合，重合部分要逐点相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-17/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-19/)
