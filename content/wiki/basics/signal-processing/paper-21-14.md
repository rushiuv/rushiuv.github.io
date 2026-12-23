{
  "title": "双边 Z 变换的核",
  "description": "天津大学 2021 年 · 第一题第4小题(定义2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

写出双边 Z 变换，说明它与离散采样时刻的联系。

<div class="solve-flow" aria-label="推导顺序"><span>连续指数核</span><span>取整数时刻</span><span>得负幂级数</span></div>

## 原理与推导

离散序列的变换为

\[
X(z)=\sum_{n=-\infty}^\infty x[n]z^{-n}.
\]

 令 \(z=e^{sT}\)，则 \(z^{-n}=e^{-snT}\)，即在采样时刻读出拉氏指数核。

## 结论与核对

模决定几何权重，辐角决定每拍旋转量。此核关系不等于直接把任意模拟传递函数替换成数字函数。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-13/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-15/)
