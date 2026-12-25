{
  "title": "矩形输入通过延迟一阶系统",
  "description": "中国石油大学 2021 · 第三题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(2)

考虑一个 LTI 连续系统，其输入信号 \(f(t)\) 和零状态响应 \(y_{zs}(t)\) 间的关系由如下方程联系

\[
y_{zs}(t)=\int_{-\infty}^t e^{-(t-\tau)} f(\tau-2)d\tau
\]

（1）计算该系统的单位冲激响应 \(h(t)\)。

（2）计算当输入信号 \(f(t)\) 为如下图所示的信号时系统的零状态响应 \(y_{zs}(t)\)。

![题图](/images/signal819/diagrams/30-13.svg)

**本题各问**　[在积分核里识别两秒纯延时](/wiki/basics/signal-processing/paper-30-13/)　·　**矩形输入通过延迟一阶系统**

## 解题过程

**本问**　矩形输入通过延迟一阶系统

系统

\[
y=\int_{-\infty}^t e^{-(t-\tau)}f(\tau-2)d\tau
\]

输入在 \([-1,2]\) 为 1，其他为零。求零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　延迟后积分变量只在 \([1,4]\) 内有效。

**第 3 步**　上限不足 1 时输出为零。

**第 4 步**　进入矩形后从 1 积到 \(t\)，输出按 \(1-e^{-(t-1)}\) 上升。

**第 5 步**　超过 4 则固定从 1 积到 4，只剩衰减尾巴。

## 作答

\[
\begin{aligned}&y=(1-e^{-(t-1)})u(t-1)\\&\quad -(1-e^{-(t-4)})u(t-4)\end{aligned}
\]

在 4 秒处连续，之后等于 \((1-e^{-3})e^{-(t-4)}\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-13/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-15/)
