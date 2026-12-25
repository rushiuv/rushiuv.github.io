{
  "title": "卷积的总面积",
  "description": "清华大学 2022 · 第一题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第6小题

若 \(y(t)=x(t)*h(t)\)，则 \(y(t)\) 的积分面积为 \(x(t)\) 的积分面积与 \(h(t)\) 的积分面积（　）。

**A.** 相加

**B.** 相乘

**C.** 相卷积

**D.** 相减

## 解题过程

若 \(y=x*h\) 且两信号绝对可积，输出积分面积与两输入面积有什么关系？

**第 1 步**　把卷积积分代入总面积，用绝对可积性交换次序。

\[
\int y(t)dt=\int x(\tau)\left[\int h(t-\tau)dt\right]d\tau
\]

内层换元 \(v=t-\tau\)，积分限不变。注意这里求带符号面积，不是模平方积分。

**第 2 步**　在全时间范围积分时，每个平移副本 \(h(t-\tau)\) 的面积不变。

**第 3 步**　因此内积分给

\[
\int h
\]

外积分再贡献

\[
\int x
\]

**第 4 步**

\[
Y(0)=X(0)H(0).
\]

## 作答

选 B，带符号积分相乘。若任一输入的正负面积相消，输出总面积也为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-05/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-07/)
