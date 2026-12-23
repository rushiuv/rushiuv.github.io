{
  "title": "从原点起每两秒的冲激列",
  "description": "四川大学 2020 年 · 第一题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sum_{n=0}^\infty\delta(t-2n)\) 的拉普拉斯变换。

<div class="solve-flow" aria-label="推导顺序"><span>逐根变换</span><span>等比相加</span><span>限制实部</span></div>

## 原理与推导

第 \(n\) 根单位面积冲激贡献 \(e^{-2ns}\)，第一项为 1。等比级数收敛要求公比模小于 1，即 \(e^{-2\Re s}<1\)。

## 结论与核对

\[
F(s)=\frac1{1-e^{-2s}},\quad\Re s>0
\]

起始索引为零，不能删去原点冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-07/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-09/)
