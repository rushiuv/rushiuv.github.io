{
  "title": "二阶闭环的反馈增益范围",
  "description": "中南大学 2021 年 · 第五题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统闭环分母为 \(s^2+4s+3+k\)，实数 \(k\) 在什么范围内稳定？

<div class="solve-flow" aria-label="推导顺序"><span>根和为负</span><span>根积须正</span><span>排除原点</span></div>

## 原理与推导

二阶多项式的两个根和为负四，积为 \(3+k\)。若是实根，积为正且和为负才会同在左半面。若是共轭根，则实部为负二。

\[
k>-3
\]

## 结论与核对

临界值负三使原点成为极点，不属于 BIBO 稳定。负反馈增益不必强制为正。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-14/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-16/)
