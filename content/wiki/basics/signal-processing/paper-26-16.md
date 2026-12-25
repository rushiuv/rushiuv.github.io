{
  "title": "同频正交项的平均功率",
  "description": "西南交通大学 2021 · 第三题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题

已知周期信号

\[
y(t)=-1+2\cos2t-3\sin2t+\sin3t
\]

求该信号的平均功率 \(P\)。

## 解题过程

求

\[
-1+2\cos2t-3\sin2t+\sin3t
\]

 的平均功率。

**第 1 步**　按平均功率定义，把幅度模平方后取时间平均。对周期波形只需计算一个周期。

\[
P=\frac1T\int_{t_0}^{t_0+T}|x(t)|^2dt
\]

直流项直接平方，不同谐波的交叉项在整周期上相消。

**第 2 步**　在 \(2\pi\) 内，直流和各正余弦交叉项都积为零。

**第 3 步**　同频率的正弦与余弦也正交。

**第 4 步**　常数功率为幅度平方，非零谐波功率为幅度平方的一半。

## 作答

\[
P=1+(4+9+1)/2=8
\]

不能把同频率的两个带符号振幅直接相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-15/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-17/)
