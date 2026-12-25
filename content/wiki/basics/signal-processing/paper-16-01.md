{
  "title": "由双指数响应恢复微分方程",
  "description": "南昌大学 2021 · 第一题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第1小题

冲激响应

\[
h(t)=\frac32(e^{-2t}+e^{-4t})u(t)
\]

求微分方程＿＿。

## 解题过程

\[
h(t)=\tfrac32(e^{-2t}+e^{-4t})u(t)
\]

输入 \(x\)，输出 \(y\)。写系统微分方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　右边指数分别对应 \(1/(s+2)\) 和 \(1/(s+4)\)。

**第 3 步**　通分得 \(H=(3s+9)/(s^2+6s+8)\)。

**第 4 步**　分母作用于输出，分子作用于输入。

**第 5 步**

\[
y''+6y'+8y=3x'+9x
\]

## 作答

右端含输入导数。以静态值核对，直流增益 \(9/8\) 正好等于冲激响应总面积。

---

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-02/)
