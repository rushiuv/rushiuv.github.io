{
  "title": "含一次时间因子的拉氏变换",
  "description": "长安大学 2021 年 · 第一题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((1-t)e^{-2t}u(t)\) 的拉氏变换。

<div class="solve-flow" aria-label="推导顺序"><span>指数变换</span><span>时间乘法求导</span><span>通分</span></div>

## 原理与推导

第一项给 \(1/(s+2)\)。乘 \(t\) 对应像函数取负导数，因此需从第一项中减去 \(1/(s+2)^2\)。

## 结论与核对

选 D，

\[
F=\frac{s+1}{(s+2)^2},\quad\Re s>-2.
\]

 零时刻右极限为一，可由高频初值检验。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-08/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-10/)
