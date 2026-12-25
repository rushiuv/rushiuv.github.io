{
  "title": "斜坡指数信号的延时分解",
  "description": "西北工业大学 2020 · 第一题第10小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第10小题

求 \(te^{-(t-2)}u(t-1)\) 的拉氏变换。

## 解题过程

求 \(te^{-(t-2)}u(t-1)\) 的拉普拉斯变换。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　令 \(v=t-1\)，则 \(t=v+1\)，指数为 \(e\,e^{-v}\)。

**第 3 步**　延迟前信号含一项斜坡乘指数及一项普通指数。

**第 4 步**

\[
F(s)=e^{1-s}\left[\frac1{(s+1)^2}+\frac1{s+1}\right]
\]

## 作答

收敛域 \(\Re s>-1\)。开关在一秒，不能把指数中的二误当作延迟量。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-09b/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-11/)
