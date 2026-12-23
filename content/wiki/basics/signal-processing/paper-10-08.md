{
  "title": "变换延迟作用于整段信号",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求单边拉普拉斯变换 \(se^{-s}/(s^2+1)\) 的原函数。

<div class="solve-flow" aria-label="推导顺序"><span>识别余弦</span><span>整体右移</span><span>一秒开启</span></div>

## 原理与推导

先去掉 \(e^{-s}\)，剩下 \(s/(s^2+1)\)，对应从零开始的余弦。乘回延迟因子后，波形和开关同时右移一个单位。

\[
x(t)=\cos(t-1)u(t-1)
\]

## 结论与核对

选 A。在第一秒以前信号为零，刚开启时为一，排除正弦和未延迟的阶跃。

---

国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一8 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-07/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-09/)
