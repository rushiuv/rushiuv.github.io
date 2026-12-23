{
  "title": "自卷积支撑左端",
  "description": "天津大学 2021 年 · 第一题第8小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(g\) 在负半至零为一，在零至一为负一，其他零，求 \((g*g)(-1)\)。

<div class="solve-flow" aria-label="推导顺序"><span>左端相加</span><span>单点接触</span><span>面积为零</span></div>

## 原理与推导

原支撑左端负半，翻移后第二因子 \(g(-1-v)\) 的右端为负半。两者最多只在一个点相接，且都是普通有界函数。

## 结论与核对

积分为零。支撑端点相加标志开始接触，不能据一个孤立点算出有限面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-29/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-31/)
