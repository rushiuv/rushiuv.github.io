{
  "title": "冲激缩放与积分限",
  "description": "国防科技大学 2021 · 第一题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第4小题

下列四个等式中，成立的是（　）。

**A.**

\[
\delta(2t-2)=\frac12\delta(t-2)
\]

**B.**

\[
\int_{-1}^1 e^{-t}\delta(t-2)dt=e^{-2}
\]

**C.**

\[
\int_{-\infty}^{\infty}2\delta(t-2)dt=2
\]

**D.**

\[
e^{-2t}\delta(t-2)=e^{-2}\delta(t-2)
\]

## 解题过程

辨析 \(\delta(2t-2)\) 的落点、\([-1,1]\) 内的 \(\delta(t-2)\)、全轴的 \(2\delta(t-2)\) 面积和 \(e^{-2t}\delta(t-2)\) 权重。

**第 1 步**　先解冲激自变量等于零的方程，再判断积分区间是否包含该点。

\[
\begin{aligned}&\delta(2t-2)=\tfrac12\delta(t-1),\\&\quad \int_{-1}^1\delta(t-2)dt=0\end{aligned}
\]

在全轴上移位不改变面积，乘以 2 才使面积加倍。

**第 2 步**　冲激落点由括号为零确定，因此第一项是 \(\delta(t-1)/2\)。

**第 3 步**　第二项落点在区间外，积分为零。

**第 4 步**　最后一项指数取 \(t=2\)，给出 \(e^{-4}\)。

**第 5 步**

\[
\int_{-\infty}^{\infty}2\delta(t-2)dt=2
\]

## 作答

选 C。时移只改位置，冲激前的常数才决定面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-03/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-05/)
