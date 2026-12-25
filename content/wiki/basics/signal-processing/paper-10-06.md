{
  "title": "分数周期取公共倍数",
  "description": "国防科技大学 2021 · 第一题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第6小题

已知周期信号

\[
x(t)=\cos\left(\frac{\pi t}2+\frac{3\pi}4\right)-2\sin\left(\frac{4\pi t}3+\frac\pi4\right)
\]

其周期为（　）。

**A.** 8

**B.** 12

**C.** 16

**D.** 24

## 解题过程

求

\[
\cos(\pi t/2+3\pi/4)-2\sin(4\pi t/3+\pi/4)
\]

 的基本周期。

**第 1 步**　分别计算两个周期。

\[
\begin{aligned}&T_1=2\pi/(\pi/2)=4,\\&\quad T_2=2\pi/(4\pi/3)=3/2\end{aligned}
\]

令 \(4m=3n/2\)，最小正整数解为

\[
m=3,n=8
\]

所以共同周期为 12。

**第 2 步**　角频率分别对应周期四与二分之三。

**第 3 步**　公共周期应同时容纳整数个两种周期，因此 \(4m=3n/2\)，即 \(8m=3n\)。

**第 4 步**　最小正整数解为三和八。

**第 5 步**

\[
T=4\times3=12
\]

## 作答

选 B。两个不同频率分量的初相不改变各自周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-05/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-07/)
