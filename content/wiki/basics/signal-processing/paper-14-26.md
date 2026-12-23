{
  "title": "带初始电压的两只电容并联",
  "description": "昆明理工大学 2021 年 · 第四题第4小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

1 F 电容初压 \(U_0\)，与初压零的 2 F 电容、1 Ω 电阻在零时并联。画复频域模型。

<div class="solve-flow" aria-label="推导顺序"><span>初压转电源</span><span>电容转阻抗</span><span>并联列节点</span></div>

## 原理与推导

初压电容可表示为阻抗 \(1/s\) 串联上正下负的电压源 \(U_0/s\)，未充电电容直接用 \(1/(2s)\)，电阻保持 1 Ω。三支路接在同一对节点。

## 结论与核对

记第一电容向右送出的电流为 \(I\)，公共电压为 \(U\)，则 \(U=U_0/s-I/s\)，同时 \(I=(2s+1)U\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-25/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-27/)
