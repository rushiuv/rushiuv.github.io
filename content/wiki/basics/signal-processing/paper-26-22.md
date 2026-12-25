{
  "title": "平方抽样函数的三角谱",
  "description": "西南交通大学 2021 · 第四题(a) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第四题(a)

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

**本题各问**　**平方抽样函数的三角谱**　·　[加上直流与乘载波的区别](/wiki/basics/signal-processing/paper-26-23/)　·　[载波将直流箭头搬到哪里](/wiki/basics/signal-processing/paper-26-24/)　·　[第一低通截去哪些斜边](/wiki/basics/signal-processing/paper-26-25/)　·　[冲激采样后连续谱和冲激面积如何缩放](/wiki/basics/signal-processing/paper-26-26/)　·　[末级低通保留了哪些采样副本](/wiki/basics/signal-processing/paper-26-27/)

## 解题过程

**本问**　平方抽样函数的三角谱

\[
x(t)=20[\operatorname{Sa}(20t)]^2/\pi
\]

其中

\[
\operatorname{Sa}(v)=\sin v/v
\]

画其幅度谱。

**第 1 步**　单个抽样函数的矩形谱半宽为 20。平方对应两个矩形卷积，平移量为 \(\omega\) 时重叠长度为

\[
L=\max(40-|\omega|,0)
\]

移频到正负 40 后，两段支集分别为零到 80、−80 到零。

**第 2 步**　单个抽样函数对应高 \(\pi/20\)、半宽 20 的矩形。

**第 3 步**　平方后两个矩形频域卷积，重合长度为 \(40-|\omega|\)。

**第 4 步**　乘原系数及卷积比例 \(1/(2\pi)\) 后峰值恰为 1。

![平方抽样函数的三角谱](/images/signal819/papers/paper-26-22.svg)

## 作答

\[
X=(1-|\omega|/40)_+
\]

依次连接 \((-40,0),(0,1),(40,0)\)，其余为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-21/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-23/)
