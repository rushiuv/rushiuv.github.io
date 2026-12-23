{
  "title": "拉氏收敛为何不保证傅里叶收敛",
  "description": "广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

拉普拉斯变换存在时，普通傅里叶变换仍可能不存在吗？

<div class="solve-flow" aria-label="推导顺序"><span>指数增长</span><span>实部提供衰减</span><span>虚轴不收敛</span></div>

## 原理与推导

取 \(f=e^tu(t)\)，拉氏积分的指数部分是 \(e^{(1-s)t}\)，只要 \(\Re s>1\) 便收敛。傅里叶积分相当于把实部置零，指数增长未受抑制。

## 结论与核对

正确。应当先看虚轴是否落在收敛域，再考虑令 \(s=j\omega\)。仅有代数式能代入不足以证明积分存在。

---

广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一4 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-03/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-05/)
