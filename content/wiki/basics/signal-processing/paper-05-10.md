{
  "title": "同时反转两个卷积因子",
  "description": "电子科技大学 2021 · 第一题第10小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第10小题

已知 \(y(t)=x(t)*h(t)\)，则用 \(y(t)\) 表示 \(y_1(t)=x(-t)*h(-t)\) 为（　）。

**A.** \(y_1(t)=y(t)\)

**B.** \(y_1(t)\) 不能用 \(y(t)\) 表示

**C.** \(y_1(t)=-y(t)\)

**D.** \(y_1(t)=y(-t)\)

## 解题过程

已知 \(y(t)=x(t)*h(t)\)，求 \(x(-t)*h(-t)\) 与它的关系。

**第 1 步**　设原卷积为 \(y\)。两因子同时反折后，取 \(v=-\tau\)。

\[
\int x(-\tau)h(\tau-t)d\tau=\int x(v)h(-t-v)dv
\]

两积分均取全实轴。负号由交换积分限抵消，不产生额外的负幅度。

**第 2 步**　展开后积分核为 \(x(-\tau)h(\tau-t)\)。

**第 3 步**　令 \(v=-\tau\)，积分上下限互换与微分负号抵消，剩下

\[
\int_{-\infty}^{\infty}x(v)h(-t-v)\,dv
\]

这正是把原输出的时间变量替换成负值。

## 作答

选 D，\(y(-t)\)。同时反转两个输入不会使输出幅值额外变号。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-09/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-11/)
