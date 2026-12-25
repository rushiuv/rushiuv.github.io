{
  "title": "隔拍为零的余弦序列如何求 Z 变换",
  "description": "广东工业大学 2021 · 第一题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第9小题

序列

\[
(\frac12)^k\cos(\frac{k\pi}2)\varepsilon(k)
\]

 的 Z 变换及收敛域为＿＿。

## 解题过程

求

\[
(1/2)^k\cos(k\pi/2)u[k]
\]

 的 Z 变换与收敛域。

**第 1 步**　奇数下标处余弦为零。令 \(k=2m\)，余弦化成 \((-1)^m\)。

\[
X(z)=\sum_{m=0}^{\infty}(-z^{-2}/4)^m
\]

公比模小于一给出外侧收敛域。

**第 2 步**　奇数拍全为零，偶数拍编号 \(2m\) 时取 \((-1/4)^m\)。

**第 3 步**　相邻有效项相隔两拍，故变换级数的公比是 \(-z^{-2}/4\)。

## 作答

\[
X(z)=\frac{4z^2}{4z^2+1},\qquad |z|>1/2
\]

边界处几何项不趋零，不能计入收敛域。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-09/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-11/)
