{
  "title": "卷积之后微分的频谱",
  "description": "四川大学 2020 年 · 第一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\frac d{dt}[\frac{\sin2t}{\pi t}*u(t-1)]\) 的频谱。

<div class="solve-flow" aria-label="推导顺序"><span>微分阶跃</span><span>卷积移位</span><span>矩形谱加相位</span></div>

## 原理与推导

将导数移到阶跃因子，得到延迟一秒的冲激。与它卷积只会使理想低通核整体延迟，矩形通带宽度保持不变。

## 结论与核对

\[
F(j\omega)=e^{-j\omega}[u(\omega+2)-u(\omega-2)]
\]

带内只多出线性相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-01/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-03/)
