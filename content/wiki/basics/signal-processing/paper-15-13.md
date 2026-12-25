{
  "title": "从一次指数测试识别系统",
  "description": "陆军工程大学 2021 · 第二题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第6小题

某 LTI 系统的激励为 \(e(t)=e^{-2t}u(t)\) 时，零状态响应为

\[
r_{zs}(t)=(\frac13e^{-t}-\frac13e^{-4t})u(t)
\]

则该系统的系统函数 \(H(s)=\)＿＿。

## 解题过程

输入 \(e^{-2t}u(t)\) 产生零状态响应

\[
(e^{-t}-e^{-4t})u(t)/3
\]

求系统函数。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　输入谱为 \(1/(s+2)\)，输出谱为 \([1/(s+1)-1/(s+4)]/3\)，通分时三恰好抵消。

**第 3 步**　取输出与输入比。

## 作答

\[
H=\frac{s+2}{(s+1)(s+4)}.
\]

 再乘输入谱，应消去负二处因子，留下观测到的两个衰减速率。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-12/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-14/)
