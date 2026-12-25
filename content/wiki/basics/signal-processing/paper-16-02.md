{
  "title": "冲激落在可去奇点",
  "description": "南昌大学 2021 · 第一题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第2小题

求

\[
\int_{-\infty}^{+\infty}\frac{\sin(\pi t)}t\delta(t)dt=
\]

＿＿。

## 解题过程

求

\[
(\sin\pi t/t)\delta(t)
\]

 在全实轴的积分。

**第 1 步**　先将冲激写成单位斜率的形式。若根落在积分区间内部，抽取公式为

\[
\int g(t)\delta(at-b)\,dt=\frac{g(b/a)}{|a|}
\]

若根在区间外，该项为零。端点要按题目的阶跃约定另判。

**第 2 步**　冲激抽取原点的值，先以连续延拓补齐可去奇点。

**第 3 步**　令 \(v=\pi t\)，将原函数写作 \(\pi\sin v/v\)。

**第 4 步**

\[
\lim_{t\to0}\frac{\sin\pi t}{t}=\pi
\]

## 作答

积分为 \(\pi\)。原式分母仅有时间，若误当归一化抽样函数会少一个圆周率。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-01/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-03/)
