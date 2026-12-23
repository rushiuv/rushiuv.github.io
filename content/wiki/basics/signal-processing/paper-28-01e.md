{
  "title": "增大的积分区间是否稳定",
  "description": "中国海洋大学 2021 年 · 第一题(1)（5）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y(t)=\int_{-\infty}^{2t}x(\tau)d\tau\)，判断 BIBO 稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>有界阶跃</span><span>积分时间增长</span><span>输出无界</span></div>

## 原理与推导

选择有界单位阶跃。负时间没有非零贡献，正时间从零累计到两倍当前时刻。

\[
x(t)=u(t)\quad\Rightarrow\quad y(t)=2tu(t)
\]

## 结论与核对

不稳定。输入始终不超过一，输出却没有统一有限上界。构造一个这样的输入已足够。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-01d/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-02/)
