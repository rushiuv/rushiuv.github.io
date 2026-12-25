{
  "title": "积分上限与输入延时相互抵消",
  "description": "华南理工大学 2021 · 第二题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题(1)

已知某初始松弛的连续时间系统

\[
y(t)=\int_{-\infty}^{t+1}e^{-(t-\tau)}x(\tau-1)d\tau
\]

（1）求系统的单位冲激响应 \(h(t)\)。

（2）已知输入 \(x(t)\) 如下图所示，求输出 \(y(t)\)。

![题图](/images/signal819/diagrams/13-03.svg)

**本题各问**　**积分上限与输入延时相互抵消**　·　[矩形脉冲经过指数核](/wiki/basics/signal-processing/paper-13-04/)

## 解题过程

**本问**　积分上限与输入延时相互抵消

求

\[
y(t)=\int_{-\infty}^{t+1}e^{-(t-\tau)}x(\tau-1)d\tau
\]

 的冲激响应。

**第 1 步**　上限多出一秒，输入自变量也带一秒偏移。先把积分变量换成实际的输入时刻，使积分上限变为当前时刻。指数中的常数因子不能同时舍去。由此可把第二问看成宽三秒矩形输入激发的一阶系统。

**第 2 步**　令 \(v=\tau-1\)，上限变成 \(t\)，指数变成 \(e^{1-(t-v)}\)。

**第 3 步**　虽然原上限超前一秒，但输入也延迟一秒，系统实际上只读取当前和过去。

**第 4 步**

\[
h(t)=e^{1-t}u(t)
\]

## 作答

输入取单位冲激后，积分在 \(\tau=1\) 才有贡献，条件是 \(t+1\ge1\)，复核开关在零时刻。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-02c/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-04/)
