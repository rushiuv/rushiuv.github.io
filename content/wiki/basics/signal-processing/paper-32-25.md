{
  "title": "并联电感的零状态电流",
  "description": "重庆邮电大学 2021 · 第18题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第18题(1)

在题 18 图所示的电路系统中，电流 \(f(t)\) 为系统激励，电流 \(y(t)\) 为系统响应。

（1）若

\[
f(t)=e^{-2t}\varepsilon(t)
\]

求系统的零状态响应 \(y_{zs}(t)\)。

（2）若 \(y(0_-)=1\)，求 \(t>0\) 时的零输入响应 \(y_{zi}(t)\)。

（3）画出系统的幅频特性和相频特性曲线。

![题图](/images/signal819/diagrams/32-25.svg)

**本题各问**　**并联电感的零状态电流**　·　[电源撤掉后电感怎样放电](/wiki/basics/signal-processing/paper-32-26/)　·　[并联 RL 分流器的幅频图](/wiki/basics/signal-processing/paper-32-27/)　·　[并联 RL 分流器的相频图](/wiki/basics/signal-processing/paper-32-28/)

## 解题过程

**本问**　并联电感的零状态电流

1 H 电感与 1 Ω 电阻并联，电流源注入 \(e^{-2t}u(t)\)，求初始电流为零时的电感电流 \(y\)。

**第 1 步**　并联两支路电压相同，电阻支路电流为 \(Li'/R\)。按节点电流守恒，代入两个单位元件值后得

\[
y'+y=e^{-2t},\qquad y(0)=0
\]

两边乘 \(e^t\)，从零积分到当前时刻，得到 \(e^ty=1-e^{-t}\)。

**第 2 步**　同一电压作用在两支路。

**第 3 步**　电感电压为 \(y'\)，数值上等于电阻电流。

**第 4 步**　由电流守恒 \(y'+y=f\)。

**第 5 步**　零状态下变换后分解为

\[
Y=\frac1{(s+1)(s+2)}=\frac1{s+1}-\frac1{s+2}
\]

## 作答

\[
y=(e^{-t}-e^{-2t})u(t)
\]

初值为零，初始斜率为 1，电流先升后降，最终没有残留。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-24/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-26/)
