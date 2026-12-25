{
  "title": "由三角输出反推矩形响应",
  "description": "陆军工程大学 2021 · 第二题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第1小题

某线性时不变系统的输入 \(f(t)\) 与零状态响应 \(y_{zs}(t)\) 的波形分别如图 3（a）与（b）所示，则系统的单位冲激响应 \(h(t)=\)＿＿。

![题图](/images/signal819/diagrams/15-07.svg)

## 解题过程

输入为零至一秒高一的矩形，零状态输出从零线性升到一秒高一，再线性降到二秒为零，求因果冲激响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　相同单位矩形卷积的值就是两窗重叠长度，先从零增至一，再从一降至零。

**第 3 步**　变换域也有 \(Y=X^2\)，故 \(H=X\)。

## 作答

\[
h=u(t)-u(t-1).
\]

 面积为一，且两矩形起止时刻相加符合输出底边。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-06/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-08/)
