{
  "title": "外侧收敛域对应的因果序列",
  "description": "清华大学 2022 年 · 第二题第4小题(2a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=z/[(z-3)(z-1/3)]\)，求因果冲激响应和收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>两个右序列</span><span>取最外域</span><span>三次幂增长</span></div>

## 原理与推导

部分分式为 \(\frac38[z/(z-3)-z/(z-1/3)]\)。因果要求两项都向右展开，所以取 \(|z|>3\)。

## 结论与核对

\[
h[n]=\tfrac38(3^n-3^{-n})u[n].
\]

 首拍零，一拍为一。含增长模态，故虽因果却不稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-24/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-26/)
