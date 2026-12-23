{
  "title": "末级低通保留了哪些采样副本",
  "description": "西南交通大学 2021 年 · 第四题(f)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

采样谱每隔 120 重复，在 \(120k\pm40\) 处峰高 \(60/\pi\) 且有面积 120 的冲激，周期中心为零，接缝处高 \(30/\pi\)。通过图 c 截止 120、增益 2 的低通。

![末级低通保留了哪些采样副本](/images/signal819/papers/paper-26-27.svg)

<div class="solve-flow" aria-label="推导顺序"><span>截取一个正频段</span><span>保留两组峰</span><span>加倍幅度与面积</span><span>镜像</span></div>

## 原理与推导

在正频率范围内除了原来的 40，还会保留相邻副本的 \(120-40=80\)。把通带内所有高度与冲激面积分别乘二，负侧镜像。

## 结论与核对

正侧横坐标 0、40、60、80、120 对应高度 \(0,120/\pi,60/\pi,120/\pi,0\)。在 \(\pm40,\pm80\) 各标面积 240，不额外乘圆周率。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-26/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-28/)
