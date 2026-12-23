{
  "title": "由严格真分式读取输入滞后",
  "description": "陆军工程大学 2021 年 · 第四题第7小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(H=(z+1/2)/[(z-1)(z-1/2)]\)，写差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>统一负幂</span><span>交叉相乘</span><span>按拍还原</span></div>

## 原理与推导

将分子与分母同时除以 \(z^2\)，得到分子 \(z^{-1}+z^{-2}/2\) 和分母 \(1-1.5z^{-1}+0.5z^{-2}\)。交叉相乘后逐项对应时移。

## 结论与核对

\[
y[n]-1.5y[n-1]+0.5y[n-2]=x[n-1]+0.5x[n-2].
\]

 输入没有零拍项，故不存在瞬时通路。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-40/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-42/)
