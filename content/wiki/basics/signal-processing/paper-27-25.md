{
  "title": "有限能量与正平均功率互斥",
  "description": "长安大学 2021 · 第三题第3小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第3小题

为什么说一个信号不可能既是功率信号又是能量信号？

## 解题过程

为什么一个信号不能同时属于能量信号和功率信号？

**第 1 步**　先判断在哪一域积分更方便。连续时间角频率变换采用正变换不带系数的约定时，能量满足

\[
E=\int|x(t)|^2dt=\frac1{2\pi}\int|X(j\omega)|^2d\omega
\]

积分都取全轴。对复数值要先取模再平方。

**第 2 步**　有限能量 \(E\) 是任意时间窗内能量的上界。

**第 3 步**　用越来越长的时长 \(T\) 去除，平均值满足 \(0\le P_T\le E/T\)，所以极限为零。

## 作答

功率信号要求有限且严格正的平均功率，因而不可能有有限能量。无须假定功率信号一定周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-24/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-26/)
