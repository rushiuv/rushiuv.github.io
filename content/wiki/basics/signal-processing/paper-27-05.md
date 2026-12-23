{
  "title": "冲激积分何时才是一",
  "description": "长安大学 2021 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较积分等于阶跃卷积、冲激累积恒一、反向等量移位的卷积不变、两次单位冲激卷积恒等，哪项错误？

<div class="solve-flow" aria-label="推导顺序"><span>原点前为零</span><span>原点处跳变</span><span>之后为一</span></div>

## 原理与推导

积分从负无穷到当前时刻，尚未越过原点时仍为零。

\[
\int_{-\infty}^t\delta(v)dv=u(t).
\]

 其他三式分别由累积、时移相加和卷积单位元得到。

## 结论与核对

选 B。只有积分窗已包含原点时才能取一，不能对所有时刻写成常数。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-04/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-06/)
