{
  "title": "五倍时间上限与移位",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二5(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

检验 \(y(t)=\int_{-\infty}^{5t}f(v)dv\) 的时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>输入移一</span><span>上限移一</span><span>输出移一却使上限移五</span></div>

## 原理与推导

输入先延迟 \(a\)，换元后原函数的积分上限成为 \(5t-a\)。输出先算再延迟则上限成为 \(5(t-a)\)。当 \(a=1\)，两上限相差四。

## 结论与核对

系统时变。选区间内非零的输入即可使两个积分不同。

---

华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二5(2) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-15/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-17/)
