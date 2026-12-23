{
  "title": "复频移与时移怎样安排顺序",
  "description": "西南交通大学 2021 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(X(s)=e^{-(s+1)}(s+1)/[(s+1)^2+1]\)，收敛域 \(\Re s>-1\)，求原函数。

<div class="solve-flow" aria-label="推导顺序"><span>识别右边余弦</span><span>延迟一秒</span><span>整体乘指数</span></div>

## 原理与推导

先看 \(e^{-s}s/(s^2+1)\)，是余弦延迟一秒后开启。将整式的 \(s\) 换成 \(s+1\)，包括延迟因子在内都随之改变，对应时域乘 \(e^{-t}\)。

## 结论与核对

选 C，

\[
x(t)=e^{-t}\cos(t-1)u(t-1)
\]

包络在 1 秒时是 \(e^{-1}\)，不能错成 1。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-05/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-07/)
