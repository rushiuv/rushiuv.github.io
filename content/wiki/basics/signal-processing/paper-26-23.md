{
  "title": "加上直流与乘载波的区别",
  "description": "西南交通大学 2021 · 第四题(b) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第四题(b)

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

**本题各问**　[平方抽样函数的三角谱](/wiki/basics/signal-processing/paper-26-22/)　·　**加上直流与乘载波的区别**　·　[载波将直流箭头搬到哪里](/wiki/basics/signal-processing/paper-26-24/)　·　[第一低通截去哪些斜边](/wiki/basics/signal-processing/paper-26-25/)　·　[冲激采样后连续谱和冲激面积如何缩放](/wiki/basics/signal-processing/paper-26-26/)　·　[末级低通保留了哪些采样副本](/wiki/basics/signal-processing/paper-26-27/)

## 解题过程

**本问**　加上直流与乘载波的区别

原谱是半宽 40、高 1 的三角形，第一个节点执行 \(y_1=x+1\)，画幅度谱。

**第 1 步**　逐个读取框图节点。首节点的圈内是加号，故 \(y_1=x+g_1\)。代入 \(g_1=1\) 得

\[
Y_1=X+\mathcal F\{1\}
\]

**第 2 步**　图中是加法器，时域常量 1 对应频域面积 \(2\pi\) 的冲激。

**第 3 步**　由于傅里叶变换线性，原有连续三角谱完全不动。

![加上直流与乘载波的区别](/images/signal819/papers/paper-26-23.svg)

## 作答

\[
Y_1=X+2\pi\delta(\omega)
\]

在原点画一根面积 \(2\pi\) 的箭头。不能把面积加到三角峰高上。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-22/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-24/)
