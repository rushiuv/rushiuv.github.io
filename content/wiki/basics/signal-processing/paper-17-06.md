{
  "title": "终值定理为何会失效",
  "description": "南京大学 2021 年 · 第一题第4小题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

右边信号 \(F(s)=(s^2+2s-3)/(2s^2+2s-3)\)，判断终值。

<div class="solve-flow" aria-label="推导顺序"><span>求极点</span><span>排除抵消</span><span>识别增长模式</span></div>

## 原理与推导

分母根为 \((-1\pm\sqrt7)/2\)，正根与分子零点 1、−3 不重合。右边信号必含对应的增长指数，不能满足终值定理的极点条件。

## 结论与核对

没有有限终值。直接在 \(sF(s)\) 中代零会给 0，这个数不代表实际长期趋势。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-05/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-07/)
