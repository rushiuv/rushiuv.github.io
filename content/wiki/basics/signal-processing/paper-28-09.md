{
  "title": "原点两个冲激不能漏减",
  "description": "中国海洋大学 2021 年 · 第四题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(h=1\) 于 \(|t|<1/2\)，其余零，\(x=h*h\)。用 \(p=\sum_k[\delta(t-2\pi k)-\delta(t-\pi k)/2]\) 乘 \(x\)，画输出谱。

![原点两个冲激不能漏减](/images/signal819/papers/paper-28-09.svg)

<div class="solve-flow" aria-label="推导顺序"><span>矩形自卷积</span><span>仅原点有效</span><span>两冲激相减</span></div>

## 原理与推导

矩形自卷积是底宽二、峰高一的三角形。除原点外所有采样点都在支撑外。原点有两组冲激重合，净权重为 \(1-1/2\)。

\[
y(t)=\tfrac12\delta(t),\qquad Y(\omega)=\tfrac12
\]

## 结论与核对

在整条频轴画高度二分之一的水平线。另一解法画成一，遗漏了原点第二组的负半权。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-08/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-10/)
