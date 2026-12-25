{
  "title": "一秒平均为什么能消掉一赫兹正弦",
  "description": "南京大学 2021 · 第七题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第2小题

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

**本题各问**　[最后一秒的滑动平均对应什么核](/wiki/basics/signal-processing/paper-17-23/)　·　**一秒平均为什么能消掉一赫兹正弦**

## 解题过程

**本问**　一秒平均为什么能消掉一赫兹正弦

对全时输入

\[
\cos\pi t+\sin(2\pi t+\pi/4)
\]

 取最后一秒平均，求稳态输出。

**第 1 步**　对输入中的每个余弦单独计算。若该频点的稳态存在，幅度乘增益，初相加系统相移。

\[
\begin{aligned}&A\cos(\omega t+\theta)\\&\quad \mapsto A|H(j\omega)|\cos(\omega t+\theta+\arg H(j\omega))\end{aligned}
\]

不同频点要分别代入，再把各路输出相加。

**第 2 步**　后一项每秒恰好完整走一周期，无论相位如何，平均均为零。

**第 3 步**　前一项周期两秒，只积半周期，原函数为 \(\sin(\pi t)/\pi\)。

## 作答

\[
y(t)=\frac{\sin\pi t-\sin(\pi t-\pi)}{\pi}=\frac2\pi\sin\pi t
\]

首项同时经历幅度衰减和半秒等效延迟。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-23/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-25/)
