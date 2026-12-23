{
  "title": "画出半秒间隔的反回声冲激列",
  "description": "南京大学 2021 年 · 第五题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

回声幅度 0.5、延迟 0.5 秒。画出恢复原信号的因果系统冲激响应。

![画出半秒间隔的反回声冲激列](/images/signal819/papers/paper-17-20.svg)

<div class="solve-flow" aria-label="推导顺序"><span>单位冲激</span><span>半秒后反相减半</span><span>再半秒恢复正向</span><span>交替衰减</span></div>

## 原理与推导

从原点放一根面积为 1 的冲激，每隔半秒再放一根，权重等于上一根乘 −0.5。每一项恰好抵消前一项通过回声通道产生的延迟副本。

## 结论与核对

在 \(0,0.5,1,1.5,2\) 秒处，箭头依次标 \(1,-1/2,1/4,-1/8,1/16\)。箭头标面积，不能连成连续衰减曲线。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-19/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-21/)
