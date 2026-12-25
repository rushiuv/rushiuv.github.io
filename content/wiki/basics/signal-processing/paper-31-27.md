{
  "title": "三个不同指数模态的零状态响应",
  "description": "中南大学 2021 · 第八题(4) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(4)

某因果 LTI 连续时间系统，其框图结构如下图所示。求

（1）该系统的系统函数 \(H(s)\)。

（2）写出系统的输入输出方程。

（3）该系统的单位冲激响应 \(h(t)\)，并判断系统是否稳定，说明理由。

（4）若该系统的初始状态为零，输入信号

\[
f(t)=e^{-t}\cdot\varepsilon(t)
\]

 时，求系统的输出信号 \(y(t)\)。

![题图](/images/signal819/diagrams/31-24.svg)

**本题各问**　[两个局部积分反馈串联](/wiki/basics/signal-processing/paper-31-24/)　·　[消去串联中间节点](/wiki/basics/signal-processing/paper-31-25/)　·　[两级局部反馈的冲激响应](/wiki/basics/signal-processing/paper-31-26/)　·　[用绝对面积判断两极点系统的稳定性](/wiki/basics/signal-processing/paper-31-26b/)　·　**三个不同指数模态的零状态响应**

## 解题过程

**本问**　三个不同指数模态的零状态响应

因果系统 \(H=1/[(s+2)(s+3)]\)，初始静止，输入 \(e^{-t}u(t)\)，求输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　输入变换额外引入负一极点。

**第 3 步**　对 \(1/[(s+1)(s+2)(s+3)]\) 分解，在三个极点的留数为半、负一、半。

**第 4 步**

\[
y(t)=\tfrac12e^{-t}(1-e^{-t})^2u(t)
\]

## 作答

展开即

\[
\tfrac12e^{-t}-e^{-2t}+\tfrac12e^{-3t}
\]

零时刻幅度与斜率均为零，符合两级积分器初始静止。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-26b/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)
