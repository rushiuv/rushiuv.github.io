{
  "title": "从两条反馈支路消去中间量",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 四1(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

框图求和点输出 \(v[k]=x[k]-5v[k-1]-6v[k-2]\)，输出 \(y[k]=v[k]+v[k-1]\)，写输入输出差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>写求和点</span><span>整式延迟相加</span><span>相邻项合成输出</span></div>

## 原理与推导

将求和点方程移项，再把整式延迟一个采样周期。两式相加后，同一系数下出现相邻两拍的和，恰好可以用输出序列替代。

\[
y[k]+5y[k-1]+6y[k-2]=x[k]+x[k-1].
\]

## 结论与核对

反馈在原求和点为负，移到方程左侧成为正。输出抽头形成右侧延迟项。

---

北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 四1(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-34/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-36/)
