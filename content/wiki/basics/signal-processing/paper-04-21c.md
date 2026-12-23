{
  "title": "阶跃因子如何决定离散系统的因果性",
  "description": "北京邮电大学 2021 年 · 第五题第1小题（3）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散 LTI 系统 \(h[n]=0.8^nu[n]\)，判断是否因果。

![阶跃因子如何决定离散系统的因果性](/images/signal819/papers/paper-04-21c.svg)

<div class="solve-flow" aria-label="推导顺序"><span>检查负下标</span><span>当前样点</span><span>更早的输入</span></div>

## 原理与推导

卷积中负下标 \(k\) 会使 \(x[n-k]\) 指向未来。此处 \(u[k]\) 使所有负下标的核都为零，因而

\[
y[n]=\sum_{k=0}^\infty0.8^kx[n-k]
\]

## 结论与核对

是因果系统。首项用当前输入，后续依次读取过去的样值。指数尾巴虽长，也不要求任何未来输入。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-21b/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-22/)
