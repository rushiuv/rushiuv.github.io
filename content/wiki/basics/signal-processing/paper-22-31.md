{
  "title": "加权指数与系统极点重合",
  "description": "武汉理工大学 2021 年 · 第九题(4b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r[k]+3r[k-1]+2r[k-2]=k(-2)^ku[k]\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>同底求等差和</span><span>异底求加权和</span><span>代回前两拍</span></div>

## 原理与推导

用 \(h[k]=[2(-2)^k-(-1)^k]u[k]\) 卷积。第一项得到 \(k(k+1)(-2)^k\)，第二项需减去 \((-1)^k\sum_{m=0}^km2^m\)，其中有限和为 \(2+(k-1)2^{k+1}\)。

\[
r_{zs}=(k^2-k+2)(-2)^k-2(-1)^k,\quad k\ge0
\]

## 结论与核对

零、一、二号应为零、负二、十四。另一解法的正一次项无法通过一号递推，故用负一次项。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-30/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-32/)
