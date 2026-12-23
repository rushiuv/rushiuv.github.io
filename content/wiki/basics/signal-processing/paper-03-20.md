{
  "title": "初始储能引起的两种增长",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三1(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y''-3y'+2y=2x'+3x\) 有 \(y(0^-)=1,y'(0^-)=3\)，求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>关断输入</span><span>保留两个初值</span><span>配出增长模态</span></div>

## 原理与推导

关掉外激励保留初值。特征多项式 \((s-1)(s-2)\) 给出两个自然模态，写成 \(Ae^t+Be^{2t}\)。无冲激时初值连续，于是 \(A+B=1,A+2B=3\)。解得 

\[
y_{zi}(t)=-e^t+2e^{2t},\quad t\ge0.
\]

## 结论与核对

代零后函数值为 1、导数为 3。正指数来自原方程的负阻尼，不能自行改成衰减。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三1(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-19/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-21/)
