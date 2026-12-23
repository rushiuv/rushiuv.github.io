{
  "title": "两种衰减速度叠成脉冲响应",
  "description": "东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四3(4) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=(1+r/3)/[(1-r/2)(1-r/4)]\)，\(r=z^{-1}\)，求单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>拆成两项</span><span>因果展开</span><span>首两拍核验</span></div>

## 原理与推导

分别把两个分式的系数记为 \(A,B\)。通分比较常数和一次项，得 \(A+B=1,-A/4-B/2=1/3\)。解出 \(A=10/3,B=-7/3\)，按因果右边序列展开。

## 结论与核对

\[
h[n]=[\tfrac{10}3(1/2)^n-\tfrac73(1/4)^n]u[n].
\]

 前两拍为一和 \(13/12\)，后期较慢的二分之一模态占主导。

---

东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四3(4) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-26/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)
