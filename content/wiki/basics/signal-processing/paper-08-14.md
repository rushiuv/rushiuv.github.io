{
  "title": "阶跃响应可以直接积分验证",
  "description": "广东工业大学 2021 · 第三题第2小题(b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(b)

系统框图如图，输入 \(f(t)=\varepsilon(t)\)，求冲激响应和零状态响应。

![题图](/images/signal819/diagrams/08-13.svg)

**本题各问**　[两级积分框图的冲激响应](/wiki/basics/signal-processing/paper-08-13/)　·　**阶跃响应可以直接积分验证**

## 解题过程

**本问**　阶跃响应可以直接积分验证

两积分器反馈系统冲激响应为

\[
(2e^{-t}-e^{-2t})u(t)
\]

求单位阶跃的零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　卷积时单位阶跃只保留过去的响应，系统又因果，故积分区间为 0 至 \(t\)。

**第 3 步**　两项积分依次为 \(2(1-e^{-t})\) 和 \(-(1-e^{-2t})/2\)。

## 作答

\[
y(t)=(3/2-2e^{-t}+e^{-2t}/2)u(t)
\]

初值为零，终值为 1.5。正时间求导正好回到冲激响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-13/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-15/)
