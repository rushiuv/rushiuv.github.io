{
  "title": "延时器如何响应冲激",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三2(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y(t)=x(t-6)\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>原点冲激</span><span>延迟六秒</span><span>面积不变</span></div>

## 原理与推导

输入单位冲激后，系统保持形状和面积，只推迟发生时刻。将测试输入直接代入可得

\[
h(t)=\delta(t-6)
\]

再与任意输入卷积，冲激挑选 \(\tau=t-6\) 处的输入值。

## 结论与核对

频响 \(e^{-j6\omega}\) 的模恒为一，验证延时器没有额外衰减。

---

国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三2(2) · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-25/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-27/)
