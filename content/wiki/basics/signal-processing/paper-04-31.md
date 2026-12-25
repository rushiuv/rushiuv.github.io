{
  "title": "并联结构的三个积分支路",
  "description": "北京邮电大学 2021 · 第十一题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十一题第1小题

一连续时间线性时不变系统的系统函数为

\[
H(s)=\frac{s+4}{s^3+6s^2+11s+6}
\]

（1）试画出系统并联结构形式的信号流图。

（2）根据第 1 题所得信号流图建立状态方程和输出方程。

**本题各问**　**并联结构的三个积分支路**　·　[以并联支路输出为状态](/wiki/basics/signal-processing/paper-04-32/)

## 解题过程

**本问**　并联结构的三个积分支路

为

\[
H(s)=(s+4)/(s^3+6s^2+11s+6)
\]

 设计并联信号流图。

**第 1 步**　先把分母写成 \((s+1)(s+2)(s+3)\)。三路分式的系数可在对应极点处分别求出。

\[
\begin{aligned}&A=3/(1\cdot2),\quad B=2/(-1\cdot1)\\&\quad  C=1/(-2\cdot-1)\end{aligned}
\]

每一路只需要一个积分器。

**第 2 步**　分母因式为 \((s+1)(s+2)(s+3)\)。

**第 3 步**　逐一遮去因子后代入对应极点，得留数 \(3/2,-2,1/2\)。

**第 4 步**

\[
H(s)=\frac{3/2}{s+1}-\frac2{s+2}+\frac{1/2}{s+3}
\]

![并联结构的三个积分支路](/images/signal819/papers/paper-04-31.svg)

## 作答

输入分成三路，各乘相应留数，在积分器前加入该路输出乘 \(-1,-2,-3\) 的反馈，三路积分结果直接相加。留数和为零，符合原式分母比分子高两阶。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-30/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-32/)
