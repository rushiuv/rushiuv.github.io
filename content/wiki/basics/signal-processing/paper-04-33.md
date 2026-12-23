{
  "title": "理想低通的幅度矩形",
  "description": "北京邮电大学 2021 年 · 第十二题第1小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(\Omega_0>0\)，画 \(H=[u(\omega+2\Omega_0)-u(\omega-2\Omega_0)]e^{-j\omega t_0}\) 的幅频图。

![理想低通的幅度矩形](/images/signal819/papers/paper-04-33.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负截止点升起</span><span>通带高度一</span><span>正截止点落下</span></div>

## 原理与推导

复指数的幅度恒为一。考察两个阶跃，负截止点以前均为零，在两截止点之间只有第一项为一，正截止点以后两项相减抵消。

\[
|H|=\begin{cases}1&|\omega|<2\Omega_0\\0&|\omega|>2\Omega_0\end{cases}
\]

## 结论与核对

矩形以零频为中心，宽 \(4\Omega_0\)，高一。边界值由阶跃在零点的约定决定。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-32/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-33b/)
