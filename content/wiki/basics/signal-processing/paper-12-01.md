{
  "title": "负斜率冲激的抽取",
  "description": "华北电力大学 2021 · 第一题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第1小题

积分

\[
\int_{-5}^5(t-3)\delta(-2t+4)dt
\]

 等于（　）。

**A.** −1

**B.** 0.5

**C.** 0

**D.** −0.5

## 解题过程

求 \([-5,5]\) 上 \((t-3)\delta(-2t+4)\) 的积分。

**第 1 步**　提取绝对尺度，负号不改变面积。

\[
\delta(-2t+4)=\frac12\delta(t-2)
\]

抽取点 2 在上下限之间，所以被抽函数取值是 \(2-3\)。

**第 2 步**　根在 \(t=2\)，属于积分区间。

**第 3 步**　尺度变换取斜率绝对值，故

\[
\delta(-2t+4)=\delta(t-2)/2
\]

再将多项式中的时间换成二。

## 作答

选 D，\((2-3)/2=-0.5\)。负号来自多项式本身，冲激翻转不改变面积符号。

---

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-02/)
