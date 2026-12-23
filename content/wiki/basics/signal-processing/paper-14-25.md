{
  "title": "带一秒延迟的并串联系统",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 四3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

上支路 \(u(t)\)，下支路 \(e^{-2t}u(t)\) 串联 \(\delta(t-1)\)，两路相加再过 \(2e^{-3t}u(t)\)。求总冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>上路积分</span><span>下路指数卷积</span><span>下路延迟</span><span>相加</span></div>

## 原理与推导

上支路末端是指数积分。下支路先将两个不同衰减率的指数卷积，得到 \(2(e^{-2t}-e^{-3t})u(t)\)，再整体延迟一秒。令 \(v=t-1\)。

## 结论与核对

\[
h(t)=\tfrac23(1-e^{-3t})u(t)+2(e^{-2v}-e^{-3v})u(v)
\]

在第一秒内下支路尚未到达，延迟项的阶跃不可漏。

---

昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 四3 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-24/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-26/)
