{
  "title": "整体反转卷积怎样分配",
  "description": "西南交通大学 2021 · 第二题第3小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第3小题

若 \(y(t)=x(t)*h(t)\)，则 \(y(-t)=x(-t)*h(-t)\)。

## 解题过程

若 \(y=x*h\)，是否有 \(y(-t)=x(-t)*h(-t)\)？

**第 1 步**　同时反折两个函数，卷积中第二个自变量变成 \(v-t\)。

\[
\int x(-v)h(v-t)dv=\int x(\tau)h(-t-\tau)d\tau
\]

右端正是原卷积在负时刻的值。

**第 2 步**　对反转后的两信号卷积，积分被积项为 \(x(-v)h(v-t)\)。

**第 3 步**　令 \(w=-v\)，积分上下限也跟着调换，最终得到 \(x(w)h(-t-w)\) 在实轴上的积分。

## 作答

成立。时间反转同时作用在两个因子上，卷积结果才能整体反转。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-12/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-14/)
