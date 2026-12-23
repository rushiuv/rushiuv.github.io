{
  "title": "从右边指数响应判断因果性和稳定性",
  "description": "中国科学院大学 2021 年 · 第七题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

首组右边序列相除得到 \(H=(1-q/6)(1-2q)/[(1-q/2)(1-q/3)]\)，\(q=z^{-1}\)。判断因果性和稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>输出为右边序列</span><span>乘有限因果因子</span><span>单位圆在域内</span></div>

## 原理与推导

第一组输出是右边的两个衰减指数。再乘有限的因果逆输入因子 \(1-q/6\) 仍是右边序列，所以选 \(|z|>1/2\)。收敛域包含单位圆，两项指数都绝对可和。

## 结论与核对

系统因果且稳定。位于 \(z=2\) 的零点只影响逆系统性质，不会把本系统变成不稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-31/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-33/)
