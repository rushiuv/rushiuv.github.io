{
  "title": "递推累积出阶跃响应",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 27 页 · 原题 九(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(y[n]-0.9y[n-1]=x[n]\)，初始静止，求单位阶跃响应。

<div class="solve-flow" aria-label="推导顺序"><span>每拍加入一</span><span>旧值保留九成</span><span>趋近十</span></div>

## 原理与推导

输入从零号开始每拍加一，过去每份输入每隔一拍衰减至九成。到第 \(n\) 拍，最早一份剩 \(0.9^n\)，最新一份为一。

\[
y[n]=\sum_{k=0}^n0.9^k=10-9(0.9)^n,\quad n\ge0
\]

## 结论与核对

负时间输出为零。零号输出一，一号为 \(1.9\)，最终趋近十，与直流增益相同。

---

北京邮电大学 2021 · 信号与系统 · 题册第 27 页 · 原题 九(1) · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-27/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-29/)
