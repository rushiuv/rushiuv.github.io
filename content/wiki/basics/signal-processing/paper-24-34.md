{
  "title": "连续系统的稳定性检验",
  "description": "西安邮电大学 2021 年 · 第五题(5a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断因果 \(H=(2s+1)/(s^2+3s+2)\) 是否 BIBO 稳定。

<div class="solve-flow" aria-label="推导顺序"><span>极点居左</span><span>指数衰减</span><span>绝对可积</span></div>

## 原理与推导

极点负一、负二均在左半平面，因果收敛域包括虚轴。还可估计冲激响应的绝对积分不超过 \(1+3/2\)。

## 结论与核对

稳定。对任意有界输入，输出幅度不会超过输入上界的二点五倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-33/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-35/)
