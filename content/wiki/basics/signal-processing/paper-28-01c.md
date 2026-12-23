{
  "title": "积分上限变化会否破坏线性",
  "description": "中国海洋大学 2021 年 · 第一题(1)（3）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y(t)=\int_{-\infty}^{2t}x(\tau)d\tau\)，判断线性。

<div class="solve-flow" aria-label="推导顺序"><span>固定观察时刻</span><span>积分分配</span><span>加权和保持</span></div>

## 原理与推导

上下限只与观察时刻有关，不由输入数值决定。对任意两路积分存在的信号和常数 \(a,b\)，可以分别对每项积分并提出常数。

\[
\int_{-\infty}^{2t}(ax_1+bx_2)d\tau=ay_1(t)+by_2(t)
\]

## 结论与核对

系统线性。虽然积分范围随时间改变，比较两路输入时用的仍是同一范围。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-01b/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-01d/)
