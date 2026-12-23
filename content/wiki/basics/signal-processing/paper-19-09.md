{
  "title": "两条差分式消去中间序列",
  "description": "厦门大学 2020 年 · 第4题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

设 \(q\) 为一拍延迟，\((1+q/4)y+(1+q/2)x=2f/3\)，\((1-5q/4)y+(2-2q)x=-5f/3\)，消去 \(x\)。

<div class="solve-flow" aria-label="推导顺序"><span>对齐中间项</span><span>两式相减</span><span>展开延迟</span></div>

## 原理与推导

第一式乘 \(2-2q\)，第二式乘 \(1+q/2\)，再相减。两边的 \(x\) 系数完全相同。整理剩余项得到 \(y\) 的系数为 \(1-3q/4+q^2/8\)，输入系数为 \(3-q/2\)。

\[
y[n]-\tfrac34y[n-1]+\tfrac18y[n-2]=3f[n]-\tfrac12f[n-1]
\]

## 结论与核对

原第二式右边带负号，消元时减去该项相当于相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-08/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-10/)
