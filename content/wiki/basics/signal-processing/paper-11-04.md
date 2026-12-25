{
  "title": "冲激没有落入积分区间",
  "description": "海南大学 2021 · 第一题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第4小题

积分

\[
\int_{-\infty}^3(2t^2+3t)\delta(\frac12t-2)dt=
\]

（　）。

## 解题过程

求

\[
\int_{-\infty}^3(2t^2+3t)\delta(t/2-2)\,dt
\]

**第 1 步**　先求冲激所在时刻。

\[
t/2-2=0\quad\Rightarrow\quad t=4
\]

检验区间 \((-\infty,3]\) 可知冲激不在其中，无需再代入多项式。

**第 2 步**　抽样前先解 \(t/2-2=0\)，得到冲激位于 4。

**第 3 步**　即使冲激受尺度变换后权重为 2，支集仍只有 4 这一个点。

## 作答

积分为 0。上限为 3，没有覆盖抽样位置。只换权重而不看区间会给出错误的非零值。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-03/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-05/)
