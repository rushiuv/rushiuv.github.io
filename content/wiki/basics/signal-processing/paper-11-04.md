{
  "title": "冲激没有落入积分区间",
  "description": "海南大学 2021 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\int_{-\infty}^3(2t^2+3t)\delta(t/2-2)\,dt\)。

<div class="solve-flow" aria-label="推导顺序"><span>解零点</span><span>比较上限</span><span>无重合</span></div>

## 原理与推导

抽样前先解 \(t/2-2=0\)，得到冲激位于 4。即使冲激受尺度变换后权重为 2，支集仍只有 4 这一个点。

## 结论与核对

积分为 0。上限为 3，没有覆盖抽样位置。只换权重而不看区间会给出错误的非零值。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-03/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-05/)
