{
  "title": "由输入与零状态输出求系统函数",
  "description": "华北电力大学 2021 · 第三题第3小题(2) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第3小题(2)

简要说明线性离散系统函数 \(H(z)\) 的三种求取方法。

**本题各问**　[由单位样值响应确定系统函数](/wiki/basics/signal-processing/paper-12-24/)　·　**由输入与零状态输出求系统函数**　·　[由递推关系写系统函数](/wiki/basics/signal-processing/paper-12-26/)

## 解题过程

**本问**　由输入与零状态输出求系统函数

已知一次离散 LTI 实验的输入、输出，如何恢复系统函数？

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　先将初态清零，或扣除零输入输出。

**第 3 步**　卷积变换成乘法，得到

\[
H(z)=Y_{zs}(z)/X(z).
\]

 这解释了为何实验需要覆盖关心的频带。

## 作答

输入没有激发的频点不能直接作比值。若输入为零频单音，仅凭稳态测量通常无法确定整个频响。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-24/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-26/)
