{
  "title": "并联 RL 分流器的幅频图",
  "description": "重庆邮电大学 2021 · 第18题(3a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第18题(3a)

在题 18 图所示的电路系统中，电流 \(f(t)\) 为系统激励，电流 \(y(t)\) 为系统响应。

（1）若

\[
f(t)=e^{-2t}\varepsilon(t)
\]

求系统的零状态响应 \(y_{zs}(t)\)。

（2）若 \(y(0_-)=1\)，求 \(t>0\) 时的零输入响应 \(y_{zi}(t)\)。

（3）画出系统的幅频特性和相频特性曲线。

![题图](/images/signal819/diagrams/32-25.svg)

**本题各问**　[并联电感的零状态电流](/wiki/basics/signal-processing/paper-32-25/)　·　[电源撤掉后电感怎样放电](/wiki/basics/signal-processing/paper-32-26/)　·　**并联 RL 分流器的幅频图**　·　[并联 RL 分流器的相频图](/wiki/basics/signal-processing/paper-32-28/)

## 解题过程

**本问**　并联 RL 分流器的幅频图

1 H 电感并联 1 Ω 电阻，输入为总电流，输出为电感电流。求并画出幅频响应。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　正弦稳态下，电阻电流与电感电流之比为 \(j\omega L/R\)。

**第 3 步**　总电流多出一份电感电流，故 \(H=1/(1+j\omega)\)。

**第 4 步**　取复数的长度即得

\[
|H|=\frac1{\sqrt{1+\omega^2}}
\]

![并联 RL 分流器的幅频图](/images/signal819/papers/paper-32-27.svg)

## 作答

曲线关于原点的纵轴对称，零频增益 1，正负 1 rad/s 处降至 \(1/\sqrt2\)。高频时电感阻抗大，多数电流走电阻。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-26/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-28/)
