{
  "title": "连续频率换成每拍相位",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

以 \(1000\) Hz 对 \(\sin(200\pi t)\) 采样，求样值序列。

<div class="solve-flow" aria-label="推导顺序"><span>采样间隔</span><span>代入时刻</span><span>每拍五分之π</span></div>

## 原理与推导

每个采样间隔为千分之一秒，代入 \(t=n/1000\)。角频率乘采样周期才是每拍增加的相位。

\[
x[n]=\sin(0.2\pi n)
\]

## 结论与核对

选 C。每十拍正好一周，与原信号一百赫兹相符。

---

国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一7 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-06/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-08/)
