{
  "title": "最后一秒的滑动平均对应什么核",
  "description": "南京大学 2021 · 第七题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第1小题

一个起始条件为零的 LTI 系统，输出 \(y(t)\) 是计算输入信号 \(x(t)\) 的最后一秒的移动平均值，也就是

\[
y(t)=\int_{t-1}^t x(\tau)d\tau
\]

（1）求该系统的单位冲激响应 \(h(t)\)。

（2）如果输入信号对所有 \(t\) 有表达式

\[
x_1(t)=\cos\pi t+\sin(2\pi t+\frac\pi4)
\]

求稳态响应 \(y_1(t)\)。

**本题各问**　**最后一秒的滑动平均对应什么核**　·　[一秒平均为什么能消掉一赫兹正弦](/wiki/basics/signal-processing/paper-17-24/)

## 解题过程

**本问**　最后一秒的滑动平均对应什么核

系统输出为

\[
y(t)=\int_{t-1}^tx(\tau)d\tau
\]

求冲激响应。

**第 1 步**　把积分改写为按延迟量求和。令 \(v=t-\tau\)，上下限分别变成 1 和 0，微元带负号，故

\[
y(t)=\int_0^1 x(t-v)\,dv
\]

与卷积对照，只有延迟处于这一秒内的输入才参与输出。

**第 2 步**　将延迟记为 \(v=t-\tau\)，则输出为 \(\int_0^1x(t-v)dv\)。

**第 3 步**　与卷积定义对照，延迟 0 到 1 秒的样本权重均为 1，其余为零。

## 作答

\[
h(t)=u(t)-u(t-1)
\]

核面积为 1，恒定输入的稳态值不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-22/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-24/)
