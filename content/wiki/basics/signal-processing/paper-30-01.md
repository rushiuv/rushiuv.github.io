{
  "title": "斜坡响应等于阶跃响应的积分",
  "description": "中国石油大学 2021 · 第一题第1小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第1小题

某连续 LTI 系统，已知当激励

\[
f_1(t)=\varepsilon(t)
\]

 时，其零状态响应为

\[
y_{zs1}(t)=e^{-2t}\varepsilon(t)+e^{-3t}\varepsilon(t)
\]

计算当输入为

\[
f_2(t)=t\varepsilon(t)
\]

 时的零状态响应 \(y_{zs2}(t)\)。

## 解题过程

连续 LTI 系统对单位阶跃的零状态响应为

\[
(e^{-2t}+e^{-3t})u(t)
\]

输入换为 \(tu(t)\) 后求零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　斜坡等于单位阶跃从负无穷到当前时刻的累积。

**第 3 步**　积分等效于卷积一个阶跃，卷积满足结合律，因此可先让阶跃通过系统，再积分阶跃响应。

**第 4 步**　对 \(t\ge0\) 两项分别积得 \((1-e^{-2t})/2\) 和 \((1-e^{-3t})/3\)。

## 作答

\[
y=(5/6-e^{-2t}/2-e^{-3t}/3)u(t)
\]

起点为零，求导能还原阶跃响应。

---

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-02/)
