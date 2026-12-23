{
  "title": "零输入响应与自由响应为何不同",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 27 页 · 原题 九(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

初始静止的因果系统 \(y[n]-0.9y[n-1]=u[n]\)，分辨零输入和自由响应。

<div class="solve-flow" aria-label="推导顺序"><span>无初值故零输入为零</span><span>常数特解十</span><span>自由项补偿初值</span></div>

## 原理与推导

撤去输入且没有初始储能，零输入响应恒为零。保留阶跃后，从常数特解 \(K-0.9K=1\) 得 \(K=10\)。再加齐次项 \(C(0.9)^n\)，由 \(y[0]=1\) 得 \(C=-9\)。

\[
y_{\rm free}[n]=-9(0.9)^nu[n]
\]

## 结论与核对

自由响应按系统模态划分，零输入响应按激励来源划分。即使初始静止，开启阶跃也会激发自然模态。

---

北京邮电大学 2021 · 信号与系统 · 题册第 27 页 · 原题 九(2) · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-28/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-30/)
