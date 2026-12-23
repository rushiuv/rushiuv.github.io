{
  "title": "冲激采样后连续谱和冲激面积如何缩放",
  "description": "西南交通大学 2021 年 · 第四题(e)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第三节点谱占据正负 60，正侧折点为 \((0,0),(40,1),(60,0.5)\)，负侧镜像，在 \(\pm40\) 另有面积 \(2\pi\) 的箭头。用周期 \(\pi/60\) 的单位冲激列采样。

![冲激采样后连续谱和冲激面积如何缩放](/images/signal819/papers/paper-26-26.svg)

<div class="solve-flow" aria-label="推导顺序"><span>求复制间隔</span><span>整谱乘周期倒数</span><span>区分峰值与冲激面积</span></div>

## 原理与推导

复制间隔为 \(2\pi/T=120\)，每份乘 \(1/T=60/\pi\)。

\[
Y_4=\frac{60}{\pi}\sum_kY_3(\omega-120k)
\]

相邻两份在边界相接。

## 结论与核对

每个 \(120k\pm40\) 处连续谱高 \(60/\pi\)，冲激面积为 120。若写成 \(120\pi\)，与前面的比例式不符。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-25/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-27/)
