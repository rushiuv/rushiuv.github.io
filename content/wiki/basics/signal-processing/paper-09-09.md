{
  "title": "半波反对称的平均值",
  "description": "广州大学 2021 · 第一题第9小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第9小题

若周期信号 \(f(t)\) 是奇谐函数，则其傅里叶级数中不会含有直流分量。

## 解题过程

只有奇次谐波的半波反对称信号是否无直流？

**第 1 步**　在一个周期的后半段令 \(v=t-T/2\)。

\[
\int_0^T x(t)dt=\int_0^{T/2}[x(v)+x(v+T/2)]dv
\]

半波反对称使方括号逐点为零。

**第 2 步**　条件 \(f(t+T/2)=-f(t)\) 使后半周积分与前半周恰好相反。

**第 3 步**

\[
C_0=\frac1T\int_0^{T/2}[f(t)+f(t+T/2)]dt=0.
\]

## 作答

正确。半周期平移反号不要求时间反射反号，它和奇函数是不同概念。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-08/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-10/)
