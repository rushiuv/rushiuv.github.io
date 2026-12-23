{
  "title": "相同极点能否保证相同响应",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散 LTI 系统的单位脉冲响应是否仅取决于极点，与零点无关？

<div class="solve-flow" aria-label="推导顺序"><span>相同分母</span><span>不同前馈</span><span>尾部幅度变化</span></div>

## 原理与推导

固定因果性和极点 \(a=1/2\)，设 \(H=(1-bz^{-1})/(1-az^{-1})\)。将分母按几何级数展开，分子再减去一拍延迟，得到 

\[
h[0]=1,\quad h[k]=(a-b)a^{k-1},\ k\ge1.
\]

## 结论与核对

错误。取 \(b=1\) 和 \(b=2\)，同一极点却有不同首拍尾值。零点改变模态权重，收敛域还决定左右边。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-04/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-06/)
