{
  "title": "写出两拍反馈的差分式",
  "description": "中南大学 2021 · 第七题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题(3)

已知某因果 LTI 离散系统的框图如下所示，系统的初始状态为 \(y(-1)=0\)，\(y(-2)=-0.5\)。求

（1）系统函数 \(H(z)\)。

（2）系统的单位样值响应 \(h(k)\)。

（3）系统的差分方程。

（4）若输入信号

\[
f(k)=\varepsilon(k)-\varepsilon(k-5)
\]

求系统的响应 \(y(k)\)。

![题图](/images/signal819/diagrams/31-20.svg)

**本题各问**　[同一输出的两条负反馈](/wiki/basics/signal-processing/paper-31-20/)　·　[负实极点产生交替序列](/wiki/basics/signal-processing/paper-31-21/)　·　**写出两拍反馈的差分式**　·　[五拍矩形与历史状态共同激励](/wiki/basics/signal-processing/paper-31-23/)

## 解题过程

**本问**　写出两拍反馈的差分式

当前输出为输入减去上一拍输出的三倍和前两拍输出的二倍，求差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　每个单位延时只后移一拍，两条支路都读取过去的输出。

**第 3 步**　先列计算式

\[
y[k]=f[k]-3y[k-1]-2y[k-2]
\]

再把历史输出移到同侧。

**第 4 步**

\[
y[k]+3y[k-1]+2y[k-2]=f[k]
\]

## 作答

若历史为零、输入为一拍单位脉冲，零号输出一，一号为负三，说明符号正确。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-21/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-23/)
