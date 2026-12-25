{
  "title": "末级低通保留了哪些采样副本",
  "description": "西南交通大学 2021 · 第四题(f) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第四题(f)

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

**本题各问**　[平方抽样函数的三角谱](/wiki/basics/signal-processing/paper-26-22/)　·　[加上直流与乘载波的区别](/wiki/basics/signal-processing/paper-26-23/)　·　[载波将直流箭头搬到哪里](/wiki/basics/signal-processing/paper-26-24/)　·　[第一低通截去哪些斜边](/wiki/basics/signal-processing/paper-26-25/)　·　[冲激采样后连续谱和冲激面积如何缩放](/wiki/basics/signal-processing/paper-26-26/)　·　**末级低通保留了哪些采样副本**

## 解题过程

**本问**　末级低通保留了哪些采样副本

采样谱每隔 120 重复，在 \(120k\pm40\) 处峰高 \(60/\pi\) 且有面积 120 的冲激，周期中心为零，接缝处高 \(30/\pi\)。通过图 c 截止 120、增益 2 的低通。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　在正频率范围内除了原来的 40，还会保留相邻副本的 \(120-40=80\)。

**第 3 步**　把通带内所有高度与冲激面积分别乘二，负侧镜像。

![末级低通保留了哪些采样副本](/images/signal819/papers/paper-26-27.svg)

## 作答

正侧横坐标 0、40、60、80、120 对应高度

\[
0,120/\pi,60/\pi,120/\pi,0
\]

在 \(\pm40,\pm80\) 各标面积 240，不额外乘圆周率。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-26/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-28/)
