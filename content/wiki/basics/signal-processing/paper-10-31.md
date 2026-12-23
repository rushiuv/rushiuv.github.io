{
  "title": "右边增长指数的稳定性",
  "description": "国防科技大学 2021 年 · 第四题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

冲激响应 \(g=e^tu(t)\)，判定系统稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>输入阶跃</span><span>积累增长</span><span>输出无界</span></div>

## 原理与推导

BIBO 稳定要求冲激响应绝对可积。此处正半轴上一直增长。更直接的检验是给有界阶跃，输出为增长指数的累积。

\[
y(t)=\int_0^te^\tau d\tau=e^t-1,\quad t\ge0
\]

## 结论与核对

输出无界，系统不稳定。对应右半平面极点一，因果收敛域排除了虚轴。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-30/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-32/)
