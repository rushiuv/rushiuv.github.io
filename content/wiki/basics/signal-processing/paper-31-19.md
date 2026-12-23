{
  "title": "因果系统的极点是否在单位圆内",
  "description": "中南大学 2021 年 · 第六题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知因果 \(H=z(z-2)/[(z-1)(z-3)]\)，判断稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>读极点</span><span>检查收敛域</span><span>有界输入反例</span></div>

## 原理与推导

极点为一和三，因果收敛域 \(|z|>3\) 不含单位圆。按外域展开，冲激响应为

\[
h[k]=\tfrac12(1+3^k)u[k]
\]

## 结论与核对

不稳定。单位样值本身就是一个有界输入，输出却趋于无穷，足以构成反例。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-18/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-20/)
