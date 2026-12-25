{
  "title": "两把梳状谱相减剩下哪些频率",
  "description": "中国海洋大学 2021 · 第四题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(1)

已知 \(h(t)\) 如图 2 所示，又有 \(x(t)=h(t)*h(t)\)，\(y(t)=x(t)p(t)\)，其中

\[
\begin{aligned}&p(t)=\sum_{n=-\infty}^{+\infty}\delta(t-2\pi n)\\&\quad -\frac12\sum_{n=-\infty}^{+\infty}\delta(t-\pi n)\end{aligned}
\]

（1）用 \(x(t)\) 的频谱 \(X(j\omega)\) 表示出 \(y(t)\) 的频谱 \(Y(j\omega)\)。

（2）画出 \(Y(j\omega)\) 的图形。

![题图](/images/signal819/diagrams/28-08.svg)

**本题各问**　**两把梳状谱相减剩下哪些频率**　·　[原点两个冲激不能漏减](/wiki/basics/signal-processing/paper-28-09/)

## 解题过程

**本问**　两把梳状谱相减剩下哪些频率

\(x=h*h\)，\(h\) 为宽一的单位矩形，\(y=xp\)。\(p\) 等于间隔 \(2\pi\) 的单位冲激列减去间隔 \(\pi\) 的半权冲激列。用 \(X\) 表示 \(Y\)。

**第 1 步**　宽一的单位门与自身卷积，在零点重叠长度为 1，支撑不超过负一至一。两组冲激的最近非零时刻绝对值都大于一。故在时域可以先核对原点权重：第一列贡献 1，第二列贡献负二分之一。

**第 2 步**　周期冲激列的变换线距与权重都为 \(2\pi/T\)。

**第 3 步**　第一组在每个整数有单位冲激，第二组在每个偶整数也有单位冲激，抵消后只剩奇整数。

**第 4 步**　时域乘法对应频域卷积。

**第 5 步**

\[
Y(\omega)=\frac1{2\pi}\sum_{k\in\mathbb Z}X(\omega-2k-1)
\]

## 作答

每份谱移动奇数个角频率单位。前面的 \(1/(2\pi)\) 由角频率变换约定决定。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-07/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-09/)
