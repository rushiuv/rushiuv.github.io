{
  "title": "零点能否保证响应衰减",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 一8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较因果系统的内圆极点、单位圆简单极点、重极点和内圆零点对响应的解释，找错误项。

<div class="solve-flow" aria-label="推导顺序"><span>零点在内</span><span>极点仍可在外</span><span>尾部仍可增长</span></div>

## 原理与推导

极点半径控制指数包络，重极点附加时间多项式。零点只会改变加权或引起消去。例如 \(H=(z-1/2)/(z-2)\) 的零点在内，因果极点却在外，响应增长。

## 结论与核对

选 D，内圆零点不能推出衰减。题中增长应理解为包络，负极点或复极点可使样本振荡。

---

华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 一8 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-07/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-09/)
