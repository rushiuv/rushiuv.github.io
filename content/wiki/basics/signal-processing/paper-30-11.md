{
  "title": "把串联卷积和并联加减放在正确位置",
  "description": "中国石油大学 2021 · 第一题第10小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第10小题

对于如下图所示的某离散 LTI 系统，利用各子系统的单位序列响应

\[
h_1(k),h_2(k),h_3(k),h_4(k),h_5(k)
\]

 表示该系统的单位序列响应 \(h(k)\)。

![题图](/images/signal819/diagrams/30-11.svg)

## 解题过程

离散 LTI 系统上路先过 \(h_1\)，分路后用 \(h_2\) 的输出减去串联 \(h_3,h_4\) 的输出。另有独立的 \(h_5\) 支路与之相加。求总单位响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　让单位样值进入系统，串联意味着前一块的响应继续与下一块卷积。

**第 3 步**　两条相减路径共用 \(h_1\)，可把它提到括号外。

**第 4 步**　第五块直接接输入，不经过第一块。

## 作答

\[
h=h_1*(h_2-h_3*h_4)+h_5
\]

星号表示离散卷积。令上路为零时应只剩 \(h_5\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-10/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-12/)
