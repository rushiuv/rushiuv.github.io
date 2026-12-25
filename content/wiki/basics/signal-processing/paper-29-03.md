{
  "title": "冲激积分完成后还保留冲激吗",
  "description": "中国科学院大学 2021 · 第一题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第3小题

积分的值为（　）。

\[
\int_{-\infty}^\infty(t+\sin t)\delta(t-\tfrac\pi6)dt
\]

**A.**

\[
(\frac\pi6+\frac12)\delta(t-\frac\pi6)
\]

**B.**

\[
\frac\pi6+\frac12
\]

**C.** 0

**D.**

\[
\frac\pi6-\frac12
\]

## 解题过程

求

\[
\int_{\mathbb R}(t+\sin t)\delta(t-\pi/6)dt
\]

**第 1 步**　设 \(g(t)=t+\sin t\)，则冲激的筛选性质给出

\[
\int g(t)\delta(t-a)dt=g(a),\qquad a=\pi/6
\]

代入后得到实数。积分已经完成，结果中不应留下关于时间的冲激。

**第 2 步**　冲激位于积分区间内部，系数函数在该处连续。

**第 3 步**　按抽样性质，积分结果就是系数函数在 \(\pi/6\) 的值，其中正弦为二分之一。

## 作答

选 B，\(\pi/6+1/2\)。若只做乘积简化才保留冲激，定积分已经消去积分变量。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-02/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-04/)
