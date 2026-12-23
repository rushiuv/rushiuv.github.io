{
  "title": "稳定条件迫使冲激响应双边",
  "description": "广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四2(2a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(H=1/[(s-2)(s+1)]\)，系统稳定，求 \(h\)。

<div class="solve-flow" aria-label="推导顺序"><span>虚轴在域内</span><span>右极点左展开</span><span>左极点右展开</span></div>

## 原理与推导

稳定要求收敛域穿过虚轴，只能选 \(-1<\Re s<2\)。正二处留数三分之一要向左展开，反变换多一个负号。负一处留数负三分之一向右展开。

## 结论与核对

\[
h=-\tfrac13e^{2t}u(-t)-\tfrac13e^{-t}u(t).
\]

 两端均衰减。汇编只保留一项会改变系统函数。

---

广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四2(2a) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-33/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-35/)
