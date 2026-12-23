{
  "title": "自卷积在一处的重合窗",
  "description": "天津大学 2021 年 · 第一题第8小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(g\) 在负半至零为一，在零至一为负一，其他零，求 \((g*g)(1)\)。

<div class="solve-flow" aria-label="推导顺序"><span>翻移一秒</span><span>负平台重合</span><span>正面积一</span></div>

## 原理与推导

乘积为 \(g(v)g(1-v)\)，共同支撑只有零到一。两个因子在内部都为负一，所以积分宽度一、乘积正一。

## 结论与核对

结果为一。原负时间平台与移位后的另一平台没有正长度交集。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-28/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-30/)
