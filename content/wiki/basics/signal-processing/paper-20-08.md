{
  "title": "从原点起每两秒的冲激列",
  "description": "四川大学 2020 · 第一题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第8小题

\[
f(t)=\sum_{n=0}^{\infty}\delta(t-2n)
\]

 的拉普拉斯变换为＿＿。

## 解题过程

求

\[
\sum_{n=0}^\infty\delta(t-2n)
\]

 的拉普拉斯变换。

**第 1 步**　在单边变换中，第 \(n\) 个冲激的面积为 1，时刻为 \(2n\)，故贡献为 \(e^{-2ns}\)。前四项是

\[
1+e^{-2s}+e^{-4s}+e^{-6s}
\]

公比的模必须严格小于 1。

**第 2 步**　第 \(n\) 根单位面积冲激贡献 \(e^{-2ns}\)，第一项为 1。

**第 3 步**　等比级数收敛要求公比模小于 1，即 \(e^{-2\Re s}<1\)。

## 作答

\[
F(s)=\frac1{1-e^{-2s}},\quad\Re s>0
\]

起始索引为零，不能删去原点冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-07/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-09/)
