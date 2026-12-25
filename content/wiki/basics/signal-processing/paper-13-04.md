{
  "title": "矩形脉冲经过指数核",
  "description": "华南理工大学 2021 · 第二题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题(2)

已知某初始松弛的连续时间系统

\[
y(t)=\int_{-\infty}^{t+1}e^{-(t-\tau)}x(\tau-1)d\tau
\]

（1）求系统的单位冲激响应 \(h(t)\)。

（2）已知输入 \(x(t)\) 如下图所示，求输出 \(y(t)\)。

![题图](/images/signal819/diagrams/13-03.svg)

**本题各问**　[积分上限与输入延时相互抵消](/wiki/basics/signal-processing/paper-13-03/)　·　**矩形脉冲经过指数核**

## 解题过程

**本问**　矩形脉冲经过指数核

系统 \(h=e^{1-t}u(t)\)，输入在 \(-2\le t<1\) 取一、其他时刻零，求输出。

**第 1 步**　上限多出一秒，输入自变量也带一秒偏移。先把积分变量换成实际的输入时刻，使积分上限变为当前时刻。指数中的常数因子不能同时舍去。由此可把第二问看成宽三秒矩形输入激发的一阶系统。

**第 2 步**　将输入看作负二秒开启、一秒关闭的两个阶跃之差。

**第 3 步**　先积累冲激响应得到 \(g(t)=e(1-e^{-t})u(t)\)。

**第 4 步**　对每个跳变复制并平移 \(g\)。

**第 5 步**

\[
y(t)=g(t+2)-g(t-1)
\]

## 作答

负二秒之前为零，一秒时达到 \(e(1-e^{-3})\)。关闭后只余这部分储存量按 \(e^{-(t-1)}\) 衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-03/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-05/)
