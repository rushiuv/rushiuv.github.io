{
  "title": "用单位圆距离勾画高频增强曲线",
  "description": "海南大学 2021 · 第五题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第3小题

已知某因果系统的系统函数

\[
H(z)=\frac{z}{(z+\frac12)(z+\frac13)}
\]

（1）画出该系统的直接型结构信号流图。（2）求此系统的单位抽样响应。（3）定性画出该系统的幅频特性曲线。

**本题各问**　[负实极点的直接型反馈结构](/wiki/basics/signal-processing/paper-11-18/)　·　[两个负极点产生交替衰减](/wiki/basics/signal-processing/paper-11-19/)　·　**用单位圆距离勾画高频增强曲线**

## 解题过程

**本问**　用单位圆距离勾画高频增强曲线

给定

\[
H(z)=z/[(z+1/2)(z+1/3)]
\]

定性画其幅频特性。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　在单位圆上分子长度为 1。

**第 3 步**　半径点从 1 走向 −1 时，到两个负实极点的距离同时缩短，分母变小，所以增益单调增加。

**第 4 步**　实系数保证幅度关于零频率对称。

![用单位圆距离勾画高频增强曲线](/images/signal819/papers/paper-11-20.svg)

## 作答

在 \(-\pi,0,\pi\) 三点依次取 3、0.5、3，光滑相连并周期延拓。它偏重高频，直流并未完全消失。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-19/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-21/)
