{
  "title": "单位 RC 低通对直流与余弦分别做什么",
  "description": "西南交通大学 2021 年 · 第三题第4小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

上级 \(4\operatorname{Sa}(2t)\) 滤波后电压为 \(6+6\cos t\)，接 1 Ω 串联 1 F，从电容取输出。求稳态波形。

<div class="solve-flow" aria-label="推导顺序"><span>分压求响应</span><span>直流直通</span><span>余弦滞后衰减</span></div>

## 原理与推导

分压关系给 \(H_2=1/(1+j\omega)\)，直流增益为 1，角频率 1 时模为 \(1/\sqrt2\)、相位为负 45°。因此保留直流，余弦分量缩小并滞后。

## 结论与核对

\[
y(t)=6+3\sqrt2\cos(t-\pi/4)
\]

沿用上一级正确归一化后，整体幅度是题中结果的一半。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-20/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-22/)
