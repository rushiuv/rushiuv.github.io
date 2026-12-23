{
  "title": "输入极点重合后的离散输出",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 八(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(H(z)=1/[(1-z^{-1}/2)(1-z^{-1}/4)]\)，输入 \((1/4)^nu[n]\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>展开两路</span><span>同底相乘累计</span><span>合并线性因子</span></div>

## 原理与推导

冲激响应由两倍半衰序列减四分之一衰减序列组成。分别与输入卷积，第一支为 \(2(1/4)^n\sum_{k=0}^n2^k\)，第二支每项相同，共 \(n+1\) 项。

\[
y[n]=[4(1/2)^n-(n+3)(1/4)^n]u[n]
\]

## 结论与核对

零号为一，一号也为一。重复极点带来线性因子，单用两个指数无法表达。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 八(2) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-18/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-20/)
