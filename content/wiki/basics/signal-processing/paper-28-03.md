{
  "title": "双边指数与提前三拍的指数卷积",
  "description": "中国海洋大学 2021 · 第二题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题(1)

求下列 LTI 系统的零状态响应。

（1）系统激励

\[
x[n]=3^nu[-n-1]+(\frac13)^nu[n]
\]

系统单位脉冲响应

\[
h[n]=(\frac14)^nu[n+3]
\]

（2）系统激励 \(x(t)\) 如图 1 所示，系统单位冲激响应

\[
h(t)=e^{-(t+1)}u(t+1)
\]

![题图](/images/signal819/diagrams/28-03.svg)

**本题各问**　**双边指数与提前三拍的指数卷积**　·　[延迟阶跃遇到提前指数](/wiki/basics/signal-processing/paper-28-04/)

## 解题过程

**本问**　双边指数与提前三拍的指数卷积

\[
x[n]=3^nu[-n-1]+(1/3)^nu[n]
\]

\(h[n]=(1/4)^nu[n+3]\)，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　令 \(L=n+3\)，则

\[
y=64\sum_{k=0}^\infty4^{-k}x[L-k]
\]

**第 3 步**　若 \(L<0\)，全是左边指数，公比为 \(1/12\)。

**第 4 步**　若 \(L\ge0\)，从零到 \(L\) 用右边项，公比 \(3/4\)，后段用左边项。

**第 5 步**

\[
\frac{y[n]}{64}=\begin{cases}12\cdot3^L/11&L<0\\4\cdot3^{-L}-32\cdot4^{-L}/11&L\ge0\end{cases}
\]

## 作答

在 \(L=0\) 两个延拓公式都给 \(12/11\)。输入负时间非零，不能把卷积整体乘以 \(u[n]\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-02e/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-04/)
