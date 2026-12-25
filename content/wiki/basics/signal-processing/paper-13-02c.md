{
  "title": "周期余弦和属于能量还是功率信号",
  "description": "华南理工大学 2021 · 第一题第2小题 · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第一题第2小题

已知离散信号

\[
x(n)=\cos\frac95\pi n+\cos\frac34\pi n
\]

判断该信号是否为周期信号，若为周期信号，写出其基波周期，并判断 \(x(n)\) 是功率信号还是能量信号。

**本题各问**　[两个离散余弦能否同时重复](/wiki/basics/signal-processing/paper-13-02/)　·　[两个余弦相加的最小周期](/wiki/basics/signal-processing/paper-13-02b/)　·　**周期余弦和属于能量还是功率信号**

## 解题过程

**本问**　周期余弦和属于能量还是功率信号

判断

\[
x[n]=\cos(9\pi n/5)+\cos(3\pi n/4)
\]

 的能量或功率类型。

**第 1 步**　若 \(x[n+N]=x[n]\)，长度为 \(N\) 的一段会完整复制。对非零周期序列，每周期贡献相同的正能量，因而总能量发散，平均功率则等于一段样值平方和除以 \(N\)。

**第 2 步**　取四十拍公共周期。

**第 3 步**　两频率对应不同且非共轭的整数频点，交叉项的周期平均为零。

**第 4 步**　每个余弦平方的平均值是二分之一。

**第 5 步**

\[
P=\frac1{40}\sum_{n=0}^{39}x^2[n]=1
\]

## 作答

属于功率信号。每周期贡献四十单位能量，周期不断重复，总能量发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-02b/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-03/)
