{
  "title": "原点单极点能决定整个响应吗",
  "description": "广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一10 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统函数在原点有单极点，冲激响应是否一定为常数？

<div class="solve-flow" aria-label="推导顺序"><span>拆出原点极点</span><span>检查其他项</span><span>常数仅是分量</span></div>

## 原理与推导

原点单极点只说明部分分式含 \(A/s\)。取因果 \(H=1/s+1/(s+1)\)，则

\[
h=(1+e^{-t})u(t).
\]

 除了常数模态还有衰减模态。

## 结论与核对

汇编按仅有原点单极点且无直接项判对。按题面仅说存在该极点，应判错。

---

广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一10 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-09/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-11/)
