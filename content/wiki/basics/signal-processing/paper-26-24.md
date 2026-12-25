{
  "title": "载波将直流箭头搬到哪里",
  "description": "西南交通大学 2021 · 第四题(c) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第四题(c)

已知某信号处理系统框图如图（a）所示（注意加法器和乘法器的图示），其中，输入信号

\[
x(t)=\frac{20}\pi(\mathrm{Sa}\,20t)^2
\]

\(g_1(t)=1\)，\(g_2(t)=\cos40t\)，

\[
g_3(t)=\sum_{n=-\infty}^{\infty}\delta(t-\frac\pi{60}n)
\]

滤波器的频率响应 \(H_1(j\omega)\) 如图（b）所示，\(H_2(j\omega)\) 如图（c）所示。请分别画出 \(x(t)\)、\(y_1(t)\)、\(y_2(t)\)、\(y_3(t)\)、\(y_4(t)\)、\(y(t)\) 的幅度频谱图。

原卷框图两级均印作 \(H_2\)，图（b）也标成 \(H_2\)。下图及解答依正文将第一级记为 \(H_1\)，截止角频率依次取 60、120。

![题图](/images/signal819/diagrams/26-22.svg)

**本题各问**　[平方抽样函数的三角谱](/wiki/basics/signal-processing/paper-26-22/)　·　[加上直流与乘载波的区别](/wiki/basics/signal-processing/paper-26-23/)　·　**载波将直流箭头搬到哪里**　·　[第一低通截去哪些斜边](/wiki/basics/signal-processing/paper-26-25/)　·　[冲激采样后连续谱和冲激面积如何缩放](/wiki/basics/signal-processing/paper-26-26/)　·　[末级低通保留了哪些采样副本](/wiki/basics/signal-processing/paper-26-27/)

## 解题过程

**本问**　载波将直流箭头搬到哪里

\(Y_1\) 为中心高 1、半宽 40 的三角形再加面积 \(2\pi\) 的直流冲激。令 \(y_2=y_1\cos40t\)，画幅度谱。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　余弦乘法把整份频谱分成左右平移 40 的两份，权重各半。

**第 3 步**　三角谱和冲激一起移动，前者峰值减半，后者面积减半。

![载波将直流箭头搬到哪里](/images/signal819/papers/paper-26-24.svg)

## 作答

\[
Y_2=[Y_1(\omega-40)+Y_1(\omega+40)]/2
\]

在 \(\pm40\) 各有高 0.5 的三角形与面积 \(\pi\) 的箭头，三角形在原点相接。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-23/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-25/)
