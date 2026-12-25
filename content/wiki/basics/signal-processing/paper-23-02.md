{
  "title": "冲激导数为什么引入负号",
  "description": "西安理工大学 2020 · 第1题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第1题(2)

计算积分

\[
\int_{-5}^5(t^2-2t+3)\delta'(t-2)dt
\]

## 解题过程

求

\[
\int_{-5}^5(t^2-2t+3)\delta'(t-2)dt
\]

**第 1 步**　冲激导数的负号来自分部积分。边界不包含冲激，故边界项为零。

\[
\begin{aligned}&g'(t)=2t-2,\\&\quad -g'(2)=-(4-2)=-2\end{aligned}
\]

**第 2 步**　冲激位于区间内部。

**第 3 步**　分部积分时端点处没有冲激，边界项为零。

**第 4 步**　于是导数转移到多项式上并附加负号，再用冲激抽样。

## 作答

\[
-\int_{-5}^5(2t-2)\delta(t-2)dt=-2
\]

直接将多项式在 2 的值代入，只适用于没有求导的冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-01/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-03/)
