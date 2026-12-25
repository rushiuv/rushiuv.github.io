{
  "title": "冲激乘积与半轴积分",
  "description": "南京大学 2021 · 第一题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第2小题

计算

\[
\begin{aligned}&(2\cos t+3t)\delta(t+\tfrac\pi3)\\&+\int_0^{+\infty}(2\cos t+3t)\delta(t+\tfrac\pi3)dt\\&=\underline{\qquad}\end{aligned}
\]

## 解题过程

令 \(a(t)=2\cos t+3t\)，求

\[
a(t)\delta(t+\pi/3)+\int_0^\infty a(t)\delta(t+\pi/3)\,dt
\]

**第 1 步**　冲激所在时刻是 \(-\pi/3\)。

\[
a(-\pi/3)=2\cos(-\pi/3)-\pi=1-\pi
\]

第一项没做积分，须保留冲激本身。第二项在正半轴积分，不含这个点。

**第 2 步**　两处冲激都在负时间 \(-\pi/3\)。

**第 3 步**　第二项积分区间不含这个位置，所以为零。

**第 4 步**　第一项仍是分布，系数等于 \(a(-\pi/3)=1-\pi\)。

## 作答

\[
(1-\pi)\delta(t+\pi/3)
\]

没有被积分的那一项仍需保留冲激符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-02/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-04/)
