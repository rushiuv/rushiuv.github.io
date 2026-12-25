{
  "title": "移动积分窗经过一秒差分",
  "description": "武汉理工大学 2021 · 第三题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(2)

已知

\[
g(t)=\varepsilon(t)-\varepsilon(t-1)
\]

求（1）其单位冲激响应 \(h(t)\)。

（2）在激励

\[
e(t)=\int_{t-5}^{t-1}\delta(\tau)d\tau
\]

 的零状态响应，并画出系统框图。

**本题各问**　[延迟相减的冲激响应](/wiki/basics/signal-processing/paper-22-12/)　·　**移动积分窗经过一秒差分**

## 解题过程

**本问**　移动积分窗经过一秒差分

\(g(t)=e(t)-e(t-1)\)，输入

\[
e(t)=\int_{t-5}^{t-1}\delta(\tau)d\tau
\]

求零状态响应并描述框图。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　积分区间包含零时输出一，即 \(1\le t<5\)。

**第 3 步**　把这段矩形复制并向右平移一秒，再做相减。

**第 4 步**

\[
g=u(t-1)-u(t-2)-u(t-5)+u(t-6)
\]

![移动积分窗经过一秒差分](/images/signal819/papers/paper-22-13.svg)

## 作答

框图把输入分成直通正端和延迟一秒负端。第一到第二秒为正一，第五到第六秒为负一，其余为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-12/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-14/)
