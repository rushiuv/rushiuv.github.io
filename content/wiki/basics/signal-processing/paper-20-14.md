{
  "title": "每个样值有界是否足够稳定",
  "description": "四川大学 2020 年 · 第二题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若所有 \(h[n]<k\)，能否判断离散系统稳定？

<div class="solve-flow" aria-label="推导顺序"><span>选阶跃响应核</span><span>输入有界阶跃</span><span>输出持续累积</span></div>

## 原理与推导

令冲激响应为 \(u[n]\)，每项都小于 2。输入同样的阶跃，则从 0 到 \(n\) 一共累加 \(n+1\) 个 1，产生无界斜坡。

## 结论与核对

错误。需满足 \(\sum_n|h[n]|<\infty\)。即便把原条件加强成逐项绝对值有界，也无法代替总和收敛。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-13/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-15/)
