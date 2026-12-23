{
  "title": "采样副本通过低通、微分与希尔伯特系统",
  "description": "四川大学 2020 年 · 第七题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(2+\cos10t\) 由单位面积冲激列以角频率 25 采样，依次通过截止 20 的单位低通、微分器、主值核 \(1/(\pi t)\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>采样复制</span><span>放行十与十五</span><span>微分并移相</span><span>模频率加权</span></div>

## 原理与推导

采样周期为 \(2\pi/25\)，所有谱副本按周期倒数缩放。低通除直流、正负 10 外还放行最近复制谱的正负 15。微分与希尔伯特核相乘，得到 \(j\omega(-j\operatorname{sgn}\omega)=|\omega|\)，直流消失。

## 结论与核对

\[
y(t)=\frac{125}{\pi}\cos10t+\frac{375}{2\pi}\cos15t
\]

第二频率是 \(25-10=15\)，题中末行写成 5，与前面的频谱不一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-36/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)
