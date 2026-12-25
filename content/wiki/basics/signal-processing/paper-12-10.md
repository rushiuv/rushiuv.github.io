{
  "title": "周期五秒的冲激列谱",
  "description": "华北电力大学 2021 · 第一题第10小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第10小题

周期信号

\[
x(t)=\sum_{n=-\infty}^{\infty}\delta(t-5n)
\]

其傅里叶变换 \(X(j\omega)\) 为（　）。

**A.**

\[
\frac{2\pi}5\sum_{k=-\infty}^\infty\delta(\omega-\frac{2\pi k}5)
\]

**B.**

\[
\frac5{2\pi}\sum_{k=-\infty}^\infty\delta(\omega-\frac{2\pi k}5)
\]

**C.**

\[
10\pi\sum_{k=-\infty}^\infty\delta(\omega-10\pi k)
\]

**D.**

\[
\frac1{10\pi}\sum_{k=-\infty}^\infty\delta(\omega-\frac{\pi k}{10})
\]

## 解题过程

求

\[
\sum_{n\in\mathbb Z}\delta(t-5n)
\]

 的角频率谱。

**第 1 步**　每个周期内只有面积为 1 的一个冲激，故每个傅里叶级数系数都是 \(1/5\)。

\[
\omega_0=2\pi/5,\qquad X(j\omega)=2\pi\sum_k c_k\delta(\omega-k\omega_0)
\]

注意区分级数系数和谱线面积。

**第 2 步**　每周期一个单位面积冲激，各级数系数在原点抽取指数后都为 \(1/5\)，基频为 \(2\pi/5\)。

**第 3 步**　每个复指数变换后附带 \(2\pi\) 倍冲激。

## 作答

选 A，

\[
X=\frac{2\pi}5\sum_{k\in\mathbb Z}\delta(\omega-2\pi k/5).
\]

 周期越长，谱线间距越小。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-09/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-11/)
