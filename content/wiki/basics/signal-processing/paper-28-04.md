{
  "title": "延迟阶跃遇到提前指数",
  "description": "中国海洋大学 2021 · 第二题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题(2)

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

**本题各问**　[双边指数与提前三拍的指数卷积](/wiki/basics/signal-processing/paper-28-03/)　·　**延迟阶跃遇到提前指数**

## 解题过程

**本问**　延迟阶跃遇到提前指数

\(x(t)\) 在一秒前恒为一，之后升为二。\(h=e^{-(t+1)}u(t+1)\)，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　分解 \(x=1+u(t-1)\)。

**第 3 步**　常数贡献是冲激响应总面积一。

**第 4 步**　附加阶跃从一秒开始，指数核从负一秒开始，二者卷积在零秒首次重叠。

**第 5 步**

\[
y(t)=1+(1-e^{-t})u(t)
\]

## 作答

输出从一过渡到二，变化比输入早一秒，原因是题给核为非因果。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-03/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-05/)
