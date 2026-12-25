{
  "title": "以并联支路输出为状态",
  "description": "北京邮电大学 2021 · 第十一题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十一题第2小题

一连续时间线性时不变系统的系统函数为

\[
H(s)=\frac{s+4}{s^3+6s^2+11s+6}
\]

（1）试画出系统并联结构形式的信号流图。

（2）根据第 1 题所得信号流图建立状态方程和输出方程。

**本题各问**　[并联结构的三个积分支路](/wiki/basics/signal-processing/paper-04-31/)　·　**以并联支路输出为状态**

## 解题过程

**本问**　以并联支路输出为状态

\[
H(s)=(s+4)/[(s+1)(s+2)(s+3)]
\]

各路增益 \(3/2,-2,1/2\) 放在积分前，写状态与输出方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　取各路积分器输出为 \(x_i\)，输入为 \(f\)。

**第 3 步**　一阶支路 \(b/(s+a)\) 相当于 \((s+a)X=bF\)，故每路状态导数由本路衰减和外部驱动相加。

**第 4 步**

\[
\dot x_1=-x_1+3f/2,\quad\dot x_2=-2x_2-2f
\]

\[
\dot x_3=-3x_3+f/2
\]

![以并联支路输出为状态](/images/signal819/papers/paper-04-32.svg)

## 作答

输出 \(y=x_1+x_2+x_3\)。各状态间没有交叉项，输出端无需再次乘留数。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-31/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-33/)
