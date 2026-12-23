{
  "title": "一阶反馈参数的单位圆条件",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 56 页 · 原题 一7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果离散系统 \(H(z)=z/[z-2(1-k)]\)，求稳定的实数 \(k\)。

<div class="solve-flow" aria-label="推导顺序"><span>读取反馈倍率</span><span>模小于一</span><span>得开区间</span></div>

## 原理与推导

除以 \(z\) 得几何级数分母 \(1-2(1-k)z^{-1}\)。右边序列绝对可和要求 \(|2(1-k)|<1\)。于是 \(-1/2<1-k<1/2\)。

## 结论与核对

选 A，\(1/2<k<3/2\)。中点 \(k=1\) 时反馈消失，端点均为不衰减模态。

---

华北电力大学 2021 · 信号与系统 · 题册第 56 页 · 原题 一7 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-06/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-08/)
