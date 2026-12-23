{
  "title": "RL 换路后列微分方程",
  "description": "天津大学 2021 年 · 第一题第5小题(1a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

一欧电阻与一亨电感串联，开关从电源 \(v_1\) 切换到 \(v_2\)，写正时间方程。

<div class="solve-flow" aria-label="推导顺序"><span>新电源</span><span>电阻压降</span><span>电感压降</span></div>

## 原理与推导

沿电源驱动方向列回路电压，电阻压降为 \(Ri\)，电感压降为 \(Ldi/dt\)。代入数值得

\[
i'+i=v_2.
\]

## 结论与核对

时间常数 \(L/R=1\) 秒。换路前的电源仅通过初值影响后续波形。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-18/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-20/)
