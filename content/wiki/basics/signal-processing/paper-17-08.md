{
  "title": "斜线与延迟阶跃卷积",
  "description": "南京大学 2021 · 第一题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第6小题

\((2t-1)u(t)*u(t-2)=\)＿＿。

## 解题过程

求 \((2t-1)u(t)*u(t-2)\)。

**第 1 步**　两个阶跃共同要求 \(0\le\tau\le t-2\)。当上限大于零时

\[
y(t)=\left[\tau^2-\tau\right]_0^{t-2}
\]

上限小于零时没有重叠部分，不能反向积分。

**第 2 步**　积分变量必须同时满足 \(\tau\ge0\) 与 \(t-\tau\ge2\)。

**第 3 步**　因此 \(t<2\) 时无重叠，之后积到 \(t-2\)。

**第 4 步**　原函数是 \(\tau^2-\tau\)。

## 作答

\[
[(t-2)^2-(t-2)]u(t-2)
\]

刚开始时输入斜线为负，结果也应先向下再回升。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-07/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-09/)
