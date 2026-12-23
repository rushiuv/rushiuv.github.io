{
  "title": "因果性如何确定稳定性",
  "description": "中国石油大学 2021 年 · 第六题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=z^2/[(z-1/2)(z-1/4)]\) 是否稳定？

<div class="solve-flow" aria-label="推导顺序"><span>找最外极点</span><span>选外域</span><span>检查单位圆</span></div>

## 原理与推导

因果系统的冲激响应是右边序列，对应最外极点以外的收敛域。两极点的模分别为二分之一和四分之一，所以单位圆上的所有频率都落在收敛域内部。

## 结论与核对

\(|z|>1/2\) 包含单位圆，系统稳定。两种自然响应均按几何级数衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-21/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-23/)
