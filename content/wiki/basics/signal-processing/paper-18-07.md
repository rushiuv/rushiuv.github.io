{
  "title": "半周期相加揭示谐波类别",
  "description": "清华大学 2022 年 · 第一题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

周期一，前半周期由一降到四分之三，后半周期由负四分之一升到零。判断直流、奇次、偶次和有限谐波选项。

<div class="solve-flow" aria-label="推导顺序"><span>半周期配对</span><span>去掉均值</span><span>仅余奇次</span></div>

## 原理与推导

前半 \(f(t)=1-t/2\)，对应后半 \(f(t+1/2)=t/2-1/4\)。两者和为常数 \(3/4\)，故均值 \(3/8\)。扣除均值后半波反号，剩下只有奇次，且跳变需要无限谐波。

## 结论与核对

按“含有”应有直流和奇次，即 A、B。如果只取 A，忽略了先去均值再判断半波对称。非零偶次不存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-06/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-08/)
