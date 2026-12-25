{
  "title": "有限能量信号的平均功率",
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

**本题各问**　[功率信号的总能量](/wiki/basics/signal-processing/paper-10-16/)　·　**有限能量信号的平均功率**

## 解题过程

**本问**　有限能量信号的平均功率

若信号全轴能量 \(E\) 有限，求无限长时间内的平均功率。

**第 1 步**　先判断在哪一域积分更方便。连续时间角频率变换采用正变换不带系数的约定时，能量满足

\[
E=\int|x(t)|^2dt=\frac1{2\pi}\int|X(j\omega)|^2d\omega
\]

积分都取全轴。对复数值要先取模再平方。

**第 2 步**　长度为 \(T\) 的任何观察窗内，平方积分 \(E_T\) 都不超过全程能量。

**第 3 步**　除以观察时长后，上界随窗口增长趋向零。

**第 4 步**

\[
0\le\frac{E_T}{T}\le\frac E T\to0
\]

## 作答

平均功率为零。这不意味着信号处处为零，一个短脉冲也会在局部释放能量。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-16/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-17/)
