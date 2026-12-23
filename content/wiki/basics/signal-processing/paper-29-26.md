{
  "title": "强迫响应与零状态响应为何不同",
  "description": "中国科学院大学 2021 年 · 第五题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

阶跃驱动系统 \(H=(s+3)/[(s+1)(s+2)]\)，全响应 \(1.5+2e^{-t}-2.5e^{-2t}\)，按极点分强迫与自由部分。

<div class="solve-flow" aria-label="推导顺序"><span>识别输入极点</span><span>识别系统极点</span><span>按模式归类</span></div>

## 原理与推导

输入阶跃引入原点极点，产生常数项。系统极点 −1、−2 引入的衰减指数则为自由模式。零点 −3 影响权重，没有对应独立自然振荡项。

## 结论与核对

强迫部分为 \(1.5u(t)\)，自由部分为 \((2e^{-t}-2.5e^{-2t})u(t)\)。零状态响应也可能含有衰减模式，不能把两种分类混用。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-25/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-27/)
