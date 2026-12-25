{
  "title": "镜像系统为何是时变的",
  "description": "广州大学 2021 · 第三题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第三题第1小题

已知系统的激励 \(e(t)\) 与响应 \(r(t)\) 的关系为 \(r(t)=e(1-t)\)，则该系统为＿＿。

**A.** 线性时不变系统

**B.** 线性时变系统

**C.** 非线性时不变系统

**D.** 非线性时变系统

## 解题过程

系统 \(r(t)=e(1-t)\)，判断线性与时不变性。

**第 1 步**　对于反折算子，先延迟再反折和先反折再延迟分别得到

\[
x(-t-t_0),\qquad x(-t+t_0)
\]

两式不恒等，但反折并不改变加权相加的系数。

**第 2 步**　反射只改变取样位置，仍有 \(T[ae+bf]=aT[e]+bT[f]\)。

**第 3 步**　若先延迟输入，得 \(e(1-t-\tau)\)，若先反射再延迟，得 \(e(1-t+\tau)\)。

## 作答

选 B，线性时变。反射将时间平移方向反转，两个运算无法任意交换。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-20/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-22/)
