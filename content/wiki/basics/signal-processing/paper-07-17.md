{
  "title": "两音总功率",
  "description": "福州大学 2021 · 第五题第4小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第4小题

已知

\[
\begin{aligned}f(t)={}&4\cos(700\pi t+\tfrac43\pi)\\&+8\sin(2100\pi t+\tfrac7{16}\pi)\end{aligned}
\]

求（1）\(f(t)\) 的自相关函数。（2）\(f(t)\) 的功率谱。（3）画出 \(f(t)\) 的功率谱图像。（4）\(f(t)\) 的总功率。

**本题各问**　[不同谐波的时间平均自相关](/wiki/basics/signal-processing/paper-07-14/)　·　[自相关变换为功率谱](/wiki/basics/signal-processing/paper-07-15/)　·　[双边功率谱如何标权重](/wiki/basics/signal-processing/paper-07-16/)　·　**两音总功率**

## 解题过程

**本问**　两音总功率

求

\[
4\cos(700\pi t+4\pi/3)+8\sin(2100\pi t+7\pi/16)
\]

 的总平均功率。

**第 1 步**　按平均功率定义，把幅度模平方后取时间平均。对周期波形只需计算一个周期。

\[
P=\frac1T\int_{t_0}^{t_0+T}|x(t)|^2dt
\]

直流项直接平方，不同谐波的交叉项在整周期上相消。

**第 2 步**　对平方作周期平均。

**第 3 步**　不同整次谐波的乘积可化为和频与差频，两项在公共周期内的平均值都是零。

**第 4 步**　单个正弦平方的平均值为峰值平方的一半。

**第 5 步**

\[
P=\tfrac12(4^2+8^2)=40
\]

![两音总功率](/images/signal819/papers/paper-07-17.svg)

## 作答

允许直接相加功率的依据是正交。若频率相同，必须先考虑相位叠加。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-16/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-18/)
