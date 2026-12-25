{
  "title": "两个错开的矩形卷积",
  "description": "广州大学 2021 · 第二题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第3小题

已知 \(f_1(t)=u(t)-u(t-1)\)，\(f_2(t)=u(t+1)-u(t)\)，则 \(f_1(t)*f_2(t)\) 的非零值区间为＿＿。

## 解题过程

求 \(u(t)-u(t-1)\) 与 \(u(t+1)-u(t)\) 卷积的非零区间。

**第 1 步**　第一因子限定 \(0<\tau<1\)，第二因子限定 \(-1<t-\tau<0\)。同时满足时的积分长度为

\[
L(t)=\max(0,\min(1,t+1)-\max(0,t))
\]

只有长度严格大于零时卷积才非零。

**第 2 步**　第一个矩形要求 \(0<\tau<1\)，第二个翻移后要求 \(t<\tau<t+1\)。

**第 3 步**　两个单位区间相交长度为

\[
s(t)=\max(1-|t|,0).
\]

## 作答

非零区间为 \((-1,1)\)。在边界仅单点接触，积分仍为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-13/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-15/)
