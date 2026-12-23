{
  "title": "第一低通截去哪些斜边",
  "description": "西南交通大学 2021 年 · 第四题(d)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个半宽 40、高 0.5 的三角谱中心在 \(\pm40\)，各中心还有面积 \(\pi\) 的冲激。通过图 b 截止 60、增益 2 的低通，画第三节点。

![第一低通截去哪些斜边](/images/signal819/papers/paper-26-25.svg)

<div class="solve-flow" aria-label="推导顺序"><span>选第一低通</span><span>通带加倍</span><span>截断外缘</span></div>

## 原理与推导

图中文字标号有重复，按信号流的先后使用图 b。通带内全部乘二，外侧从绝对频率 60 到 80 的斜边被截掉。中心冲激仍在通带。

## 结论与核对

正侧依次连接 \((0,0),(40,1),(60,0.5)\) 后降为零，负侧镜像。两个箭头面积各为 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-24/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-26/)
