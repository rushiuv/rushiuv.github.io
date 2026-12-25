{
  "title": "积分器的单位冲激响应",
  "description": "东北大学 2020 · 第一题第5小题 · 基本概念题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 基本概念题 · 第一题第5小题

\(f(t)\) 的零状态响应是

\[
\int_{-\infty}^t f(t)dt
\]

计算系统 \(h(t)=\)＿＿。

## 解题过程

系统的零状态输出为

\[
\int_{-\infty}^t f(v)dv
\]

求 \(h(t)\)。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　改写成卷积积分时，需要一个权重让过去的输入全部保留，让未来输入全部消失。

**第 3 步**　这个权重正是 \(u(t-v)\)。

**第 4 步**

\[
y(t)=\int_{-\infty}^{\infty}f(v)u(t-v)dv.
\]

## 作答

因此 \(h(t)=u(t)\)。代入单位冲激后积分器永久保留面积一，这也说明它不能消除累计偏置。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-04/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-06/)
