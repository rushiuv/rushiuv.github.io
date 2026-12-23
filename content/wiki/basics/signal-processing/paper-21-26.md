{
  "title": "右边序列为何可能不因果",
  "description": "天津大学 2021 年 · 第一题第7小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

零点在正负半，极点在负一点五，右边冲激响应。判断因果性。

<div class="solve-flow" aria-label="推导顺序"><span>分子高一阶</span><span>长除得正幂</span><span>提前一拍</span></div>

## 原理与推导

忽略非零倍率，\(H=(z^2-1/4)/(z+3/2)\)。多项式长除首项为 \(z\)，对应 \(\delta[n+1]\)，在负一拍已有响应。

## 结论与核对

非因果。右边序列仅表示有有限起点，该起点可能早于零。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-25/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-27/)
