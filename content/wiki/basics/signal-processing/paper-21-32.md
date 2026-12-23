{
  "title": "零初态和自由模态的区别",
  "description": "天津大学 2021 年 · 第一题第9小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

初始状态为零，是否不可能出现自由响应分量？

<div class="solve-flow" aria-label="推导顺序"><span>零初态</span><span>阶跃启动</span><span>出现衰减项</span></div>

## 原理与推导

若自由响应指系统特征根对应的齐次项，静止一阶系统接入阶跃仍会有 \(y=1-e^{-t}\)。衰减项由系统特征根决定，用于满足初始条件。

## 结论与核对

按模态定义不一定。初态清零保证零输入项为零，不能消除输入启动所激发的自然模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-31/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-33/)
