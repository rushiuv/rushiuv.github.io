{
  "title": "右边几何序列卷积延迟阶跃",
  "description": "电子科技大学 2021 · 第一题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第4小题

卷积和的结果为（　）。

\[
(1/2)^nu(n)*\sum_{k=-\infty}^{n-2}\delta(k)
\]

**A.**

\[
-[1-(1/2)^{n-1}]u(n-2)
\]

**B.**

\[
2[1-(1/2)^{n-1}]u(n-2)
\]

**C.**

\[
[1-(1/2)^{n-1}]u(n-2)
\]

**D.**

\[
[2-(1/2)^{n-1}]u(n-2)
\]

## 解题过程

求 \((1/2)^nu[n]\) 与

\[
\sum_{k=-\infty}^{n-2}\delta[k]
\]

 的卷积。

**第 1 步**　第二个因子在上限首次包含零时开启。将其代入卷积，两个阶跃分别限制求和的下界和上界。

\[
y[n]=\sum_{k=0}^{n-2}2^{-k},\qquad n\ge2
\]

共有 \(n-1\) 项，首项是 1。若结果在第二拍以前非零或第二拍不等于 1，均可排除。

**第 2 步**　累加冲激等于 \(u[n-2]\)。

**第 3 步**　设卷积中的几何序列索引为 \(k\)，必须同时满足 \(k\ge0\) 和 \(k\le n-2\)。

**第 4 步**　所以从第 2 拍起才有重叠，且一共 \(n-1\) 项。

## 作答

选 B，

\[
2[1-(1/2)^{n-1}]u[n-2]
\]

代入 2 得首值 1，最后趋于无穷几何和 2。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-03/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-05/)
