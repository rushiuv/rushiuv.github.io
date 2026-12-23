{
  "title": "无限累加器的单位样值响应",
  "description": "西北工业大学 2020 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[k]=\sum_{i=0}^{\infty}f[k-i]\)，求单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>脉冲进入</span><span>此后始终被计入</span><span>离散阶跃</span></div>

## 原理与推导

令输入为 \(\delta[k]\)。只有下标 \(k-i=0\) 的一项能贡献一，且 \(i\) 必须非负，故只有 \(k\ge0\) 时才能选到这一项。

\[
h[k]=u[k]
\]

## 结论与核对

单位脉冲被永久累计，尾部没有衰减，故该累加器对持续常输入将无界增长。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-04/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-06/)
