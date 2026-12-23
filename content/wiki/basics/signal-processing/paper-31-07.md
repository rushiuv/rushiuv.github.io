{
  "title": "周期冲激列的频谱",
  "description": "中南大学 2021 年 · 第三题(1)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sum_{n\in\mathbb Z}\delta(t-nT)\) 的角频率谱并作图。

![周期冲激列的频谱](/images/signal819/papers/paper-31-07.svg)

<div class="solve-flow" aria-label="推导顺序"><span>一周期单位面积</span><span>所有系数相等</span><span>等距梳状谱</span></div>

## 原理与推导

周期为 \(T\)，任取以原点为中心的一周期，仅有一根权重一的冲激，故每个傅里叶级数系数均为 \(1/T\)。每个复指数对应面积 \(2\pi\)。令 \(\Omega_s=2\pi/T\)，得到

\[
P(\omega)=\Omega_s\sum_k\delta(\omega-k\Omega_s)
\]

## 结论与核对

在每个 \(\Omega_s\) 的整数倍处画向上箭头，包括零频，权重均为 \(\Omega_s\)。横轴越密的时域抽样，频域复制间隔越大。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-06/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-07b/)
