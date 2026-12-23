{
  "title": "有界本振的稳定界",
  "description": "天津大学 2021 年 · 第一题第2小题(2d)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(r(t)=e(t)\cos t\) 的 BIBO 稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>输入上界</span><span>系数不超一</span><span>输出仍有界</span></div>

## 原理与推导

余弦绝对值不超过一。给定输入上界 \(M\)，有

\[
|r(t)|\le |e(t)|\le M.
\]

 无需积分也能建立对所有时刻都成立的界。

## 结论与核对

稳定。对这个时变系统直接估计比套用 LTI 冲激响应判据更合适。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-09/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-11/)
