{
  "title": "积分到两倍时刻会不会预读未来",
  "description": "中国海洋大学 2021 年 · 第一题(1)（4）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y(t)=\int_{-\infty}^{2t}x(\tau)d\tau\)，判断因果性。

<div class="solve-flow" aria-label="推导顺序"><span>当前一秒</span><span>上限二秒</span><span>读取未来</span></div>

## 原理与推导

观察时刻取一。此时积分上限为二，在一到二之间改变输入就能改变已经要求给出的一秒输出。取两路输入在一秒及以前全零，仅第二路在一到二之间为一。

\[
y_2(1)-y_1(1)=\int_1^2 1\,d\tau=1
\]

## 结论与核对

非因果。即使负时间范围内没有未来读取，正时间的一个反例也足以推翻全程因果。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-01c/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-01e/)
