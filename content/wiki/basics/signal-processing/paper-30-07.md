{
  "title": "阶跃响应求导时会不会漏冲激",
  "description": "中国石油大学 2021 · 第一题第6小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第6小题

已知某连续 LTI 系统的阶跃响应为

\[
g(t)=2(1-e^{-2t})\varepsilon(t)
\]

计算该系统的单位冲激响应 \(h(t)\)。

## 解题过程

连续 LTI 系统的阶跃响应为 \(g=2(1-e^{-2t})u(t)\)，求冲激响应。

**第 1 步**　对同一零状态 LTI 系统，输入从单位冲激变为阶跃，输出也作一次积分。再从阶跃变为斜坡，则再积分一次。

\[
s(t)=\int_{-\infty}^t h(v)dv,\qquad h(t)=s'(t)
\]

若阶跃响应有跳变，求导时还要加上相应面积的冲激。

**第 2 步**　单位阶跃的导数是单位冲激，所以冲激响应等于阶跃响应的导数。

**第 3 步**　乘积求导包含平滑部分和跳变项，本题括号在零点恰为零，因此乘 \(\delta(t)\) 的项消失。

## 作答

\[
h=4e^{-2t}u(t)
\]

全轴积分为 2，等于阶跃响应最后稳定的高度。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-06/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-08/)
