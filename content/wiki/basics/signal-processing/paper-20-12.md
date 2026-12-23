{
  "title": "极点相同能否决定零输入响应",
  "description": "四川大学 2020 年 · 第二题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断两个离散线性时不变系统极点相同是否意味着零输入响应相同。

<div class="solve-flow" aria-label="推导顺序"><span>相同极点</span><span>改变初值</span><span>模式权重不同</span></div>

## 原理与推导

极点只规定可出现的自然模式。考虑同样的递推 \(y[n]=y[n-1]/2\)，初始值取 0 时恒为零，取 1 时却产生衰减序列。某些初值甚至会让特定模式消失。

## 结论与核对

不能保证。还要知道初始状态及状态如何映到输出。仅说候选特征根相同才是可支持的结论。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-11/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-13/)
