{
  "title": "学硕卷的同步恢复框图",
  "description": "天津大学 2021 年 · 第七题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号限于 \(|\omega|<\pi/4\)，输出为 \(x(t)\sin(2\pi t)/2\)。能否恢复，怎样搭建系统？

<div class="solve-flow" aria-label="推导顺序"><span>输出</span><span>同相正弦相乘</span><span>四倍低通</span><span>恢复原波形</span></div>

## 原理与推导

将输出再乘相同相位的 \(\sin(2\pi t)\)。平方降幂后得到

\[
v=\tfrac14x(t)[1-\cos(4\pi t)].
\]

 基带缩到四分之一，另两份副本在正负 \(4\pi\)，与原带充分分离。

## 结论与核对

可以恢复。接入通带增益四、截止 \(2\pi\) 的理想低通即可。相位要同步，不能直接除以有零点的正弦。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-49/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)
