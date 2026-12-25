{
  "title": "抽样点被积分上限扫过",
  "description": "四川大学 2020 · 第一题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第1小题

\[
\int_{-\infty}^t\sin\pi\tau\cdot\delta(2\tau-1)d\tau=
\]

＿＿。

## 解题过程

求

\[
\int_{-\infty}^t\sin(\pi\tau)\delta(2\tau-1)d\tau
\]

**第 1 步**　先将冲激写成单位斜率的形式。若根落在积分区间内部，抽取公式为

\[
\int g(t)\delta(at-b)\,dt=\frac{g(b/a)}{|a|}
\]

若根在区间外，该项为零。端点要按题目的阶跃约定另判。

**第 2 步**　将冲激变为 \(\delta(\tau-1/2)/2\)，它在半秒处取到正弦峰值 1。

**第 3 步**　上限扫过该点前没有面积，扫过后留下半个单位面积。

## 作答

\[
\tfrac12u(t-1/2)
\]

跳变位置和高度碰巧相同，一个来自零点，一个来自尺度。

---

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-02/)
