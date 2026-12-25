{
  "title": "延迟余弦外乘时间和指数",
  "description": "清华大学 2022 · 第二题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第2小题

求

\[
te^{-4t}\cos[2(t-1)]u(t-1)
\]

 的拉氏变换。

## 解题过程

求

\[
te^{-4t}\cos[2(t-1)]u(t-1)
\]

 的拉氏变换。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　记 \(p=s+4\)，把指数衰减并入积分核。

**第 3 步**　余弦延迟后变换为 \(e^{-p}p/(p^2+4)\)，外乘时间相当于对整个表达式取负导数，包括延迟因子。

## 作答

\[
F=e^{-p}\left[\frac p{p^2+4}+\frac{p^2-4}{(p^2+4)^2}\right].
\]

 收敛域 \(\Re s>-4\)。第一项正是延迟因子求导的贡献。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-18/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-20/)
