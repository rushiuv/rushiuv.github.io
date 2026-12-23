{
  "title": "串并联与一秒延迟",
  "description": "广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统上支路串联 \(1/s\) 和 \(1/(s+2)\)，下支路 \(e^{-s}/(s+1)\)，两路相加，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>上路串联</span><span>部分分式</span><span>加下路延迟指数</span></div>

## 原理与推导

上路相乘后是 \((1/s-1/(s+2))/2\)，对应从零逐渐升至二分之一。下路把单位衰减指数整体延迟一秒。

## 结论与核对

\[
h=\tfrac12(1-e^{-2t})u(t)+e^{-(t-1)}u(t-1).
\]

 上路极点为负二，不能在部分分式中改成负一。最终值二分之一可核对。

---

广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四3 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-36/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-38/)
