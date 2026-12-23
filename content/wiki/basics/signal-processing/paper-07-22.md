{
  "title": "超前与延时的两个子系统",
  "description": "福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 八1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散串联关系为 \(y_1[n-2]=x[n]-0.4x[n-1]\)，\(y[n]-y[n-1]/3=y_1[n-2]\)。求两级系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>第一路超前</span><span>第二路延时</span><span>反馈递推</span></div>

## 原理与推导

按双边 Z 变换，延时两拍使变换乘 \(z^{-2}\)。第一式被延时的是输出，隔离它须除以这个因子，第二式被延时的是输入。

\[
H_1=z^2-0.4z,\quad H_2=\frac{z^{-2}}{1-z^{-1}/3}
\]

## 结论与核对

首级有正幂，等价于读取未来样点。后级明确延迟两拍，足以抵消这段超前。

---

福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 八1 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-21/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-23/)
