{
  "title": "冲激和挑出哪个下标",
  "description": "武汉理工大学 2021 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sum_{m=0}^\infty(-1)^k\delta[k-m]\) 的 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>匹配下标</span><span>单边交替</span><span>等比求和</span></div>

## 原理与推导

负下标没有冲激匹配。非负下标只剩 \(m=k\) 一项，可把乘数写成 \((-1)^m\)，故原序列为 \((-1)^ku[k]\)。

\[
F(z)=\sum_{k=0}^\infty(-z^{-1})^k=\frac1{1+z^{-1}}
\]

## 结论与核对

收敛域为 \(|z|>1\)。负一处的极点对应不衰减的正负交替。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-04/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-06/)
