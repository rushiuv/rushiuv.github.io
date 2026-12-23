{
  "title": "二次分母的正负两根",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 二6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(X(z)=z^2/(z^2-z-2)\)、\(|z|>2\) 的逆变换。

<div class="solve-flow" aria-label="推导顺序"><span>因式分解</span><span>按外域展开</span><span>正增长加交替项</span></div>

## 原理与推导

分母为 \((z-2)(z+1)\)。按 \(z/(z-a)\) 拆分，系数满足 \(A+B=1,A-2B=0\)，即 \(2/3,1/3\)。外侧域说明两项均向右展开。

## 结论与核对

\[
x[n]=(\tfrac23 2^n+\tfrac13(-1)^n)u[n].
\]

 前两拍为一、一。代根可排除把两根误写为负二和正一。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 二6 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-16/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-18/)
