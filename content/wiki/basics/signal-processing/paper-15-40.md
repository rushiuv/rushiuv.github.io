{
  "title": "用零极点与终值确定系统增益",
  "description": "陆军工程大学 2021 年 · 第四题第7小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

二阶因果离散系统有零点负二分之一，极点二分之一和一，且 \(h[\infty]=3\)。求 \(H\)。

<div class="solve-flow" aria-label="推导顺序"><span>零极点构式</span><span>消去单位根</span><span>定增益一</span></div>

## 原理与推导

按图无其他有限零点，设 \(H=K(z+1/2)/[(z-1)(z-1/2)]\)。用终值定理乘 \(1-z^{-1}\) 消掉单位根，在一处取极限得 \(3K=3\)。

## 结论与核对

\[
H=\frac{z+1/2}{(z-1)(z-1/2)}.
\]

 因果域 \(|z|>1\)，其余极点严格在单位圆内，终值检验可用。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-39/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-41/)
