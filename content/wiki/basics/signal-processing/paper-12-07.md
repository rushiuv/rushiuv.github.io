{
  "title": "一阶反馈参数的单位圆条件",
  "description": "华北电力大学 2021 · 第一题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第7小题

设有一个离散因果反馈系统，其系统函数为

\[
H(z)=\frac{z}{z-2(1-k)}
\]

若要使该系统稳定，常数 \(K\) 应该满足的条件是（　）。

**A.** \(0.5<k<1.5\)

**B.** \(k>0.5\)

**C.** \(k<1.5\)

**D.** \(-\infty<k<+\infty\)

## 解题过程

因果离散系统 \(H(z)=z/[z-2(1-k)]\)，求稳定的实数 \(k\)。

**第 1 步**　唯一极点为 \(2(1-k)\)。因果条件取外域，稳定要求单位圆严格在外域中。

\[
-1<2(1-k)<1\quad\Longrightarrow\quad \tfrac12<k<\tfrac32
\]

**第 2 步**　除以 \(z\) 得几何级数分母 \(1-2(1-k)z^{-1}\)。

**第 3 步**　右边序列绝对可和要求 \(|2(1-k)|<1\)。

**第 4 步**　于是 \(-1/2<1-k<1/2\)。

## 作答

选 A，\(1/2<k<3/2\)。中点 \(k=1\) 时反馈消失，端点均为不衰减模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-06/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-08/)
