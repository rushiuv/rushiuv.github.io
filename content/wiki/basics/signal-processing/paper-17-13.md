{
  "title": "极点都在左半平面是否保证稳定",
  "description": "南京大学 2021 年 · 第二题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

未给因果性，连续时间有理系统的极点全部位于左半平面，能否确定稳定？

<div class="solve-flow" aria-label="推导顺序"><span>指定左侧展开</span><span>考察负时间</span><span>检查绝对积分</span></div>

## 原理与推导

取 \(H=1/(s+1)\)，令收敛域在 −1 左侧，对应 \(-e^{-t}u(-t)\)。极点在左半平面，但响应向过去无限增长，绝对积分发散。

## 结论与核对

不能保证。还需收敛域包含虚轴，因果且适当有理时可由左半平面极点推出这一点。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-12/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-14/)
