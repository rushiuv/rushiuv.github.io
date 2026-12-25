{
  "title": "根式函数被缩放冲激抽样",
  "description": "电子科技大学 2021 · 第一题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第7小题

积分的结果为（　）。

\[
\int_{-\infty}^{+\infty}\sqrt{t^2+4t-1}\cdot\delta(2t-2)dt
\]

**A.** 0

**B.** 1

**C.** \(1/2\)

**D.** 2

## 解题过程

求

\[
\int_{-\infty}^{\infty}\sqrt{t^2+4t-1}\,\delta(2t-2)\,dt
\]

**第 1 步**　冲激自变量斜率为 2，零点为 1。先标准化再抽取。

\[
\delta(2t-2)=\tfrac12\delta(t-1)
\]

根式在抽取点的值为 2，积分还要乘以二分之一。

**第 2 步**　冲激的支集只有 \(t=1\)。

**第 3 步**　该点附近根式有定义且连续，远离此点的函数值对抽样无影响。

**第 4 步**　按尺度性质

\[
\delta(2t-2)=\delta(t-1)/2
\]

## 作答

选 B，

\[
\tfrac12\sqrt{1+4-1}=1
\]

直接代入而忽略冲激压缩会误算成 2。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-06/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-08/)
