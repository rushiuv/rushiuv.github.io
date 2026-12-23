{
  "title": "从冲激累积出阶跃",
  "description": "广州大学 2021 年 · 第二题第1小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

用单位冲激表示单位阶跃。

<div class="solve-flow" aria-label="推导顺序"><span>原点前零</span><span>越过单位面积</span><span>原点后一</span></div>

## 原理与推导

把冲激从负无穷累积到当前时刻，尚未越过原点时累计为零，越过后为一。

\[
u(t)=\int_{-\infty}^t\delta(v)dv.
\]

## 结论与核对

反向验证有 \(u'=\delta\)。端点取值约定不影响广义导数。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-11/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-13/)
