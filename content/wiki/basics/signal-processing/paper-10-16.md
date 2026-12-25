{
  "title": "功率信号的总能量",
  "description": "国防科技大学 2021 · 第二题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第1小题

功率有限信号的能量为＿＿，能量有限信号的平均功率为＿＿。

**本题各问**　**功率信号的总能量**　·　[有限能量信号的平均功率](/wiki/basics/signal-processing/paper-10-16b/)

## 解题过程

**本问**　功率信号的总能量

正的有限平均功率信号，其总能量是多少？

**第 1 步**　先判断在哪一域积分更方便。连续时间角频率变换采用正变换不带系数的约定时，能量满足

\[
E=\int|x(t)|^2dt=\frac1{2\pi}\int|X(j\omega)|^2d\omega
\]

积分都取全轴。对复数值要先取模再平方。

**第 2 步**　记以原点为中心、长度为 \(T\) 的观察窗内能量为 \(E_T\)。

**第 3 步**　若平均功率为正，就存在足够大的窗口，使单位时间收集的能量至少为平均值的一半。

**第 4 步**

\[
E_T/T\to P>0\quad\Rightarrow\quad E_T>PT/2
\]

## 作答

总能量无穷大。这里按功率信号的定义要求平均功率严格为正，如果仅要求功率有限且允许为零，就不能直接推出结论。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-15/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-16b/)
