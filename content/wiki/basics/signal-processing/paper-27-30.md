{
  "title": "相同指数卷积为何多出时间因子",
  "description": "长安大学 2021 · 第四题第2小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题(1)

系统框图如图所示，已知

\[
h_1(t)=\delta(t)-\delta(t-1)
\]

\[
h_2(t)=e^{-t}\varepsilon(t)
\]

输入

\[
f(t)=e^{-t}\varepsilon(t)
\]

（1）若 \(h_3(t)=0\)，求系统的零状态响应。

（2）若

\[
h_3(t)=\delta(t)-\delta(t-2)
\]

求系统函数 \(h(t)\)。

（3）在条件（2）的情况下求系统输出 \(y(t)\)。

![题图](/images/signal819/diagrams/27-30.svg)

**本题各问**　**相同指数卷积为何多出时间因子**　·　[积分支路怎样形成矩形窗](/wiki/basics/signal-processing/paper-27-31/)　·　[两种不同延时的并联输出](/wiki/basics/signal-processing/paper-27-32/)

## 解题过程

**本问**　相同指数卷积为何多出时间因子

上路将 \(f=e^{-t}u(t)\) 依次送过

\[
\delta(t)-\delta(t-1)
\]

 和 \(e^{-t}u(t)\)，下路积分再过零系统，两路相减。求零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　下路输出恒零。

**第 3 步**　上路利用卷积交换律先让两个相同指数卷积，在 \(0\le\tau\le t\) 中乘积恒为 \(e^{-t}\)，积分长度为 \(t\)。

**第 4 步**　记 \(q(t)=te^{-t}u(t)\)，冲激对再取一次延迟差。

## 作答

\[
y(t)=q(t)-q(t-1)
\]

延迟作用于整个函数，包括时间因子和阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-29/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-31/)
