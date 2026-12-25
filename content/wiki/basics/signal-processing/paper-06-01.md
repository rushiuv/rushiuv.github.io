{
  "title": "冲激抽取中的面积系数",
  "description": "东北大学 2020 · 第一题第1小题 · 基本概念题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 基本概念题 · 第一题第1小题

计算

\[
\int_{-\infty}^{\infty}(t^2-3t+2)\delta(2t-3)dt=
\]

＿＿。

## 解题过程

求

\[
(t^2-3t+2)\delta(2t-3)
\]

 在整个实轴上的积分。

**第 1 步**　先将冲激写成单位斜率的形式。若根落在积分区间内部，抽取公式为

\[
\int g(t)\delta(at-b)\,dt=\frac{g(b/a)}{|a|}
\]

若根在区间外，该项为零。端点要按题目的阶跃约定另判。

**第 2 步**　冲激只在 \(2t-3=0\) 时起作用，但它的面积随横坐标缩放而变。

**第 3 步**　换元 \(v=2t-3\) 给出 \(dt=dv/2\)，因此

\[
I=\tfrac12[(3/2)^2-3(3/2)+2]=-\tfrac18.
\]

## 作答

结果为负，因为抽取点在多项式两根之间。若算成负四分之一，漏掉了面积缩放。

---

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-02/)
