{
  "title": "延迟余弦外乘时间和指数",
  "description": "清华大学 2022 年 · 第二题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(te^{-4t}\cos[2(t-1)]u(t-1)\) 的拉氏变换。

<div class="solve-flow" aria-label="推导顺序"><span>指数移频</span><span>余弦延迟</span><span>乘积求导</span></div>

## 原理与推导

记 \(p=s+4\)，把指数衰减并入积分核。余弦延迟后变换为 \(e^{-p}p/(p^2+4)\)，外乘时间相当于对整个表达式取负导数，包括延迟因子。

## 结论与核对

\[
F=e^{-p}\left[\frac p{p^2+4}+\frac{p^2-4}{(p^2+4)^2}\right].
\]

 收敛域 \(\Re s>-4\)。第一项正是延迟因子求导的贡献。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-18/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-20/)
