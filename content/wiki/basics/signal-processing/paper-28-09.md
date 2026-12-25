{
  "title": "原点两个冲激不能漏减",
  "description": "中国海洋大学 2021 · 第四题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(2)

已知 \(h(t)\) 如图 2 所示，又有 \(x(t)=h(t)*h(t)\)，\(y(t)=x(t)p(t)\)，其中

\[
\begin{aligned}&p(t)=\sum_{n=-\infty}^{+\infty}\delta(t-2\pi n)\\&\quad -\frac12\sum_{n=-\infty}^{+\infty}\delta(t-\pi n)\end{aligned}
\]

（1）用 \(x(t)\) 的频谱 \(X(j\omega)\) 表示出 \(y(t)\) 的频谱 \(Y(j\omega)\)。

（2）画出 \(Y(j\omega)\) 的图形。

![题图](/images/signal819/diagrams/28-08.svg)

**本题各问**　[两把梳状谱相减剩下哪些频率](/wiki/basics/signal-processing/paper-28-08/)　·　**原点两个冲激不能漏减**

## 解题过程

**本问**　原点两个冲激不能漏减

\(h=1\) 于 \(|t|<1/2\)，其余零，\(x=h*h\)。用

\[
p=\sum_k[\delta(t-2\pi k)-\delta(t-\pi k)/2]
\]

 乘 \(x\)，画输出谱。

**第 1 步**　宽一的单位门与自身卷积，在零点重叠长度为 1，支撑不超过负一至一。两组冲激的最近非零时刻绝对值都大于一。故在时域可以先核对原点权重：第一列贡献 1，第二列贡献负二分之一。

**第 2 步**　矩形自卷积是底宽二、峰高一的三角形。

**第 3 步**　除原点外所有采样点都在支撑外。

**第 4 步**　原点有两组冲激重合，净权重为 \(1-1/2\)。

**第 5 步**

\[
y(t)=\tfrac12\delta(t),\qquad Y(\omega)=\tfrac12
\]

![原点两个冲激不能漏减](/images/signal819/papers/paper-28-09.svg)

## 作答

在整条频轴画高度二分之一的水平线。参考解画成一，遗漏了原点第二组的负半权。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-08/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-10/)
