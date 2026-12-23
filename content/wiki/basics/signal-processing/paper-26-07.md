{
  "title": "单侧斜坡补成对称三角形的频谱",
  "description": "西南交通大学 2021 年 · 第一题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实信号 \(x\) 从零时高度 2 线性下降到 1 秒时的零，其余为零，频谱 \(R+jI\)。\(y\) 为半宽 1、高 1 的对称三角形，求其频谱。

<div class="solve-flow" aria-label="推导顺序"><span>补出镜像</span><span>两侧各减半</span><span>共轭相加</span></div>

## 原理与推导

正负时间各取原信号和反转信号的一半，正好得到题图三角形，孤立端点不影响频谱。对实信号，时间反转将频谱变成共轭。

## 结论与核对

选 A，\(Y=(X+X^*)/2=R\)。由于波形取了平均，结果没有额外的二倍系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-06/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-08/)
