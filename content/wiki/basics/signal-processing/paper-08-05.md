{
  "title": "两个衰减序列卷积的有限和",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((0.2)^ku[k]\) 与 \((0.4)^ku[k]\) 的卷积。

<div class="solve-flow" aria-label="推导顺序"><span>限定重叠</span><span>提取公因子</span><span>等比求和</span></div>

## 原理与推导

两序列都从零开始，所以只有 \(0\le m\le k\) 的项贡献。提出 \(0.4^k\) 后剩下公比为一半的几何和，共有 \(k+1\) 项。

\[
0.4^k\sum_{m=0}^k(1/2)^m=2(0.4)^k-(0.2)^k
\]

## 结论与核对

结果还需乘 \(u[k]\)。首两项应为 1、0.6，直接卷积即可核对。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一4 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-04/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-06/)
