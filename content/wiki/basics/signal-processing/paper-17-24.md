{
  "title": "一秒平均为什么能消掉一赫兹正弦",
  "description": "南京大学 2021 年 · 第七题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对全时输入 \(\cos\pi t+\sin(2\pi t+\pi/4)\) 取最后一秒平均，求稳态输出。

<div class="solve-flow" aria-label="推导顺序"><span>整周期抵消</span><span>半周期积分</span><span>两端相减</span></div>

## 原理与推导

后一项每秒恰好完整走一周期，无论相位如何，平均均为零。前一项周期两秒，只积半周期，原函数为 \(\sin(\pi t)/\pi\)。

## 结论与核对

\[
y(t)=\frac{\sin\pi t-\sin(\pi t-\pi)}{\pi}=\frac2\pi\sin\pi t
\]

首项同时经历幅度衰减和半秒等效延迟。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-23/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-25/)
