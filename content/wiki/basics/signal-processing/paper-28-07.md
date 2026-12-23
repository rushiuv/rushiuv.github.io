{
  "title": "对数级数读负下标",
  "description": "中国海洋大学 2021 年 · 第三题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给出 \(X(z)=\log(1-2z)\)，\(|z|<1/2\)，用对数级数求逆 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>展开对数</span><span>正幂配负下标</span><span>左边序列</span></div>

## 原理与推导

在原点展开为 \(-\sum_{i=1}^\infty 2^iz^i/i\)。变换中下标 \(n\) 对应 \(z^{-n}\)，因此每个正幂都来自负下标。令 \(i=-n\) 得

\[
x[n]=\begin{cases}2^{-n}/n&n\le-1\\0&n\ge0\end{cases}
\]

## 结论与核对

第负一项为负二，第负二项也为负二，恰好对应级数前两项。零号单列，避免除零。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-06/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-08/)
