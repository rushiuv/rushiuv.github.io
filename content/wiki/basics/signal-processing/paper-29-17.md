{
  "title": "利用指数输入恢复冲激响应",
  "description": "中国科学院大学 2021 · 第二题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第7小题

LTI 系统，在输入 \(e(t)=e^{-t}u(t)\) 下零状态响应为

\[
r(t)=(\tfrac12 e^{-t}-e^{-2t}+2e^{3t})u(t)
\]

则该系统的冲激响应 \(h(t)=\)（　）。

## 解题过程

输入 \(e^{-t}u(t)\)，零状态输出

\[
(e^{-t}/2-e^{-2t}+2e^{3t})u(t)
\]

求 \(h\)。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　输入的变换为 \(1/(s+1)\)，所以乘 \(s+1\) 消去输入。

**第 3 步**　等价于对输出求导后加回原输出。

**第 4 步**　零点跳量是 \(1/2-1+2=3/2\)，因此求导还要补冲激。

## 作答

\[
h=\tfrac32\delta(t)+(e^{-2t}+8e^{3t})u(t)
\]

增长指数为正号，不能把该系统默认成稳定系统。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-16/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-18/)
