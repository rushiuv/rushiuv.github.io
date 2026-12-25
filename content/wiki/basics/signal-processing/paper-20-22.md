{
  "title": "常量加阶跃与衰减指数卷积",
  "description": "四川大学 2020 · 第四题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题

用卷积法计算

\[
f(t)=e^{-t}u(t)*[1+u(t)]
\]

## 解题过程

求 \(e^{-t}u(t)*[1+u(t)]\)。

**第 1 步**　常数 1 在负时间也存在，故它对应的积分上限不是当前时刻。

\[
\int_0^\infty e^{-\tau}d\tau=1,\qquad\int_0^t e^{-\tau}d\tau=1-e^{-t}
\]

第二个积分仅在 \(t\ge0\) 时计入。

**第 2 步**　用分配律拆开。

**第 3 步**　全时间常数与核卷积等于核面积 1，在负时间也存在。

**第 4 步**　阶跃部分只积从零到当前时刻，得到 \((1-e^{-t})u(t)\)。

## 作答

\[
y(t)=1+(1-e^{-t})u(t)
\]

起点之前为 1，最终趋于 2，不能给第一项也乘阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-21/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-23/)
