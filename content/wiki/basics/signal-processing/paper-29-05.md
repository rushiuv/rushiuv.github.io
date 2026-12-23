{
  "title": "改变积分下限后的冲激支集",
  "description": "中国科学院大学 2021 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(r(t)=\int_{t-2}^{\infty}e^{t-\tau}x(\tau-1)d\tau\)，求单位冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>置输入为冲激</span><span>判断积分覆盖</span><span>指数取样</span></div>

## 原理与推导

把输入取为冲激，积分中的 \(\delta(\tau-1)\) 在 \(\tau=1\) 取样。只有下限不超过 1 时才有贡献，即 \(t\le3\)。取样后指数为 \(e^{t-1}\)。

## 结论与核对

\[
h(t)=e^{t-1}u(3-t)
\]

它在负时间也非零，符合原系统会读到未来输入的事实。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-04/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-06/)
