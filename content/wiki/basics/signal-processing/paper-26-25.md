{
  "title": "第一低通截去哪些斜边",
  "description": "西南交通大学 2021 · 第四题(d) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第四题(d)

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

**本题各问**　[平方抽样函数的三角谱](/wiki/basics/signal-processing/paper-26-22/)　·　[加上直流与乘载波的区别](/wiki/basics/signal-processing/paper-26-23/)　·　[载波将直流箭头搬到哪里](/wiki/basics/signal-processing/paper-26-24/)　·　**第一低通截去哪些斜边**　·　[冲激采样后连续谱和冲激面积如何缩放](/wiki/basics/signal-processing/paper-26-26/)　·　[末级低通保留了哪些采样副本](/wiki/basics/signal-processing/paper-26-27/)

## 解题过程

**本问**　第一低通截去哪些斜边

两个半宽 40、高 0.5 的三角谱中心在 \(\pm40\)，各中心还有面积 \(\pi\) 的冲激。通过图 b 截止 60、增益 2 的低通，画第三节点。

**第 1 步**　单个抽样函数的矩形谱半宽为 20。平方对应两个矩形卷积，平移量为 \(\omega\) 时重叠长度为

\[
L=\max(40-|\omega|,0)
\]

移频到正负 40 后，两段支集分别为零到 80、−80 到零。

**第 2 步**　图中文字标号有重复，按信号流的先后使用图 b。

**第 3 步**　通带内全部乘二，外侧从绝对频率 60 到 80 的斜边被截掉。

**第 4 步**　中心冲激仍在通带。

![第一低通截去哪些斜边](/images/signal819/papers/paper-26-25.svg)

## 作答

正侧依次连接

\[
(0,0),(40,1),(60,0.5)
\]

 后降为零，负侧镜像。两个箭头面积各为 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-24/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-26/)
