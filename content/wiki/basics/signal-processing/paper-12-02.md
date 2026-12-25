{
  "title": "阶跃之和的能量类别",
  "description": "华北电力大学 2021 · 第一题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第2小题

已知信号

\[
f(t)=\varepsilon(t)+4\varepsilon(t-1)-5\varepsilon(t-2)
\]

此信号是（　）。

**A.** 功率信号

**B.** 非功率非能量信号

**C.** 能量信号

**D.** 既是功率信号又是能量信号

## 解题过程

判断 \(u(t)+4u(t-1)-5u(t-2)\) 的能量和功率类型。

**第 1 步**　以三个阶跃的开启时刻分段，依次得到 0、1、5、0。

\[
E=1^2(1-0)+5^2(2-1)=26
\]

有限能量除以无限增长的观察时长，平均功率趋于零。

**第 2 步**　零至一秒幅值一，一至二秒幅值五，之后三个系数加起来为零。

**第 3 步**　故

\[
E=1^2+5^2=26.
\]

 把有限能量除以趋于无穷的观测时长，平均功率趋零。

## 作答

选 C，能量信号。每个单独阶跃都持续无限久，但叠加后的尾部恰好抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-01/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-03/)
