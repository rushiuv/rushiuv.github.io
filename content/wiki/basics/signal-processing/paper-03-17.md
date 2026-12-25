{
  "title": "从阶跃响应得到斜坡响应",
  "description": "北京交通大学 2017 · 第二题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第8小题

若某连续时间 LTI 系统在 \(u(t)\) 作用下的零状态响应为 \(y_1(t)\)，则其在 \(tu(t)\) 作用下的零状态响应 \(y_2(t)=\)＿＿。

## 解题过程

连续 LTI 系统对 \(u(t)\) 的零状态响应为 \(y_1(t)\)，求输入 \(tu(t)\) 的零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　斜坡是阶跃从负无穷至当前的积分，即 \(u*u\)。

**第 3 步**　利用卷积结合律，先让系统处理一个阶跃，再与另一个阶跃卷积。

**第 4 步**

\[
y_2(t)=\int_{-\infty}^{t}y_1(v)dv.
\]

## 作答

若系统因果，正时间内可从零积分。未说明因果时应保留负无穷下限。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-16/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-18/)
