{
  "title": "五拍矩形与历史状态共同激励",
  "description": "中南大学 2021 · 第七题(4) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题(4)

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

**本题各问**　[同一输出的两条负反馈](/wiki/basics/signal-processing/paper-31-20/)　·　[负实极点产生交替序列](/wiki/basics/signal-processing/paper-31-21/)　·　[写出两拍反馈的差分式](/wiki/basics/signal-processing/paper-31-22/)　·　**五拍矩形与历史状态共同激励**

## 解题过程

**本问**　五拍矩形与历史状态共同激励

\[
\begin{aligned}&y[k]+3y[k-1]+2y[k-2]\\&\quad =u[k]-u[k-5]\end{aligned}
\]

\[
y[-1]=0,y[-2]=-1/2
\]

求总响应。

**第 1 步**　对递推中零状态部分，令 \(q\) 为一拍延迟。两个简单分式通分后须满足

\[
A+B=1,\quad2A+B=0
\]

这里 \(A\) 对应分母 \(1+q\)，\(B\) 对应 \(1+2q\)。若另给历史值，还要补上齐次响应。

**第 2 步**　历史单独使零拍为一、一拍为负三，恰等于

\[
h=[2(-2)^k-(-1)^k]u[k]
\]

**第 3 步**　累加 \(h\) 得阶跃响应

\[
s=[1/6-(-1)^k/2+4(-2)^k/3]u[k]
\]

**第 4 步**

\[
y[k]=h[k]+s[k]-s[k-5],\quad k\ge0
\]

## 作答

零拍输出二，直接递推为输入一加历史贡献一。矩形结束时只减延迟阶跃，初始项不再重复。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-22/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-24/)
