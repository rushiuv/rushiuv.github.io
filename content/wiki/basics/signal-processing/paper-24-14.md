{
  "title": "谐波电流的平均功率",
  "description": "西安邮电大学 2021 · 第二题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第3小题

周期电流信号

\[
i(t)=1+4\cos(3t+\tfrac\pi4)-2\sin(6t-\tfrac\pi6)\ \mathrm A
\]

则该信号平均功率为（　）。

**A.** 1 W

**B.** 2 W

**C.** 11 W

**D.** 10 W

## 解题过程

单位电阻上电流为

\[
1+4\cos(3t+\pi/4)-2\sin(6t-\pi/6)
\]

求平均功率。

**第 1 步**　各正弦分量有公共周期 \(2\pi/3\)。将电流平方再取一周期平均，不同频率的乘积以及直流与交流的交叉项都为零。每个非零频率正弦分量只贡献峰值平方的一半。

**第 2 步**　直流与各谐波在共同周期上正交，平方展开的交叉项平均为零。

**第 3 步**　每个正弦或余弦的均方为幅度平方的一半。

## 作答

选 C，

\[
P=1+4^2/2+2^2/2=11\ \mathrm W.
\]

 若实际电阻非一欧，还要乘电阻值。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-13/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-15/)
