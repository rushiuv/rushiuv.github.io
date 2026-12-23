{
  "title": "半轴积分的抽取范围",
  "description": "陆军工程大学 2021 年 · 第一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

从零到无穷积分 \(\sin(\pi t/2)[\delta(t-1)+\delta(t+1)]\)，求值。

<div class="solve-flow" aria-label="推导顺序"><span>标出冲激</span><span>仅取正一</span><span>正弦峰值</span></div>

## 原理与推导

两个冲激在正一和负一，积分下限为零，只有前者入窗。该冲激权重为一，抽取的正弦值是 \(\sin(\pi/2)\)。

## 结论与核对

选 A，结果一。若改为全轴积分，两项才会因奇对称抵消。

---

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-02/)
