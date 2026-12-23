{
  "title": "理想开关闭合时的冲激电流",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四4(2b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

1 F 电容初压 \(U_0\)，向 2 F 空电容及 1 Ω 并联负载送电，公共电压为 \((U_0/3)e^{-t/3}\)。求开关电流。

<div class="solve-flow" aria-label="推导顺序"><span>计算电压跳跃</span><span>冲激面积</span><span>求连续放电电流</span></div>

## 原理与推导

原电容电压从 \(U_0\) 跳到 \(U_0/3\)，丢失电荷 \(2U_0/3\)，因此存在这个面积的正向冲激。其后流出电流为负的电压导数乘 1 F。

## 结论与核对

\[
i(t)=\tfrac{2U_0}3\delta(t)+\tfrac{U_0}9e^{-t/3}u(t)
\]

严格在 \(t>0\) 时只剩第二项。两项面积之和为原有电荷。

---

昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四4(2b) · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-27/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-29/)
