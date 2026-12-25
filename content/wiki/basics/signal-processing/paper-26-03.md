{
  "title": "负斜率冲激的尺度因子",
  "description": "西南交通大学 2021 · 第一题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第3小题

积分的值为（　）。

\[
\int_{-\infty}^{+\infty}\sin(\tfrac{3\pi}2t)u(t+2)\delta(\tfrac{-t+1}2)dt
\]

**A.** −2

**B.** \(-1/2\)

**C.** 0

**D.** \(1/2\)

## 解题过程

求

\[
\int_{\mathbb R}\sin(3\pi t/2)u(t+2)\delta((1-t)/2)dt
\]

**第 1 步**　自变量零点在 1，斜率为负二分之一。

\[
\delta((1-t)/2)=2\delta(t-1)
\]

在 1 处阶跃等于 1，正弦为负一，故不能漏掉倍数或把尺度符号算进面积。

**第 2 步**　冲激位于 1，尺度取导数绝对值的倒数，所以等于 \(2\delta(t-1)\)。

**第 3 步**　此处阶跃已接通，正弦值为 −1。

## 作答

选 A，积分为 −2。负号来自正弦值，冲激本身不会因横轴反向而反号。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-02/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-04/)
