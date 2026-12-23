{
  "title": "卷积的总面积",
  "description": "清华大学 2022 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若 \(y=x*h\) 且两信号绝对可积，输出积分面积与两输入面积有什么关系？

<div class="solve-flow" aria-label="推导顺序"><span>平移不改面积</span><span>乘以权重</span><span>权重积分</span></div>

## 原理与推导

在全时间范围积分时，每个平移副本 \(h(t-\tau)\) 的面积不变。因此内积分给 \(\int h\)，外积分再贡献 \(\int x\)。

\[
Y(0)=X(0)H(0).
\]

## 结论与核对

选 B，带符号积分相乘。若任一输入的正负面积相消，输出总面积也为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-05/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-07/)
