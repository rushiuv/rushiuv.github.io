{
  "title": "单位序列响应的两种衰减率",
  "description": "西安邮电大学 2021 年 · 第六题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=(5-r)/[(1-r/2)(1-r/3)]\)，\(r=z^{-1}\)，求单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>拆两个分式</span><span>展开几何级数</span><span>核对前两拍</span></div>

## 原理与推导

配出 \(9/(1-r/2)-4/(1-r/3)\)，检验常数九减四为五，一次项负三加二为负一。两项都按右边几何序列展开。

## 结论与核对

\[
h[k]=(9\cdot2^{-k}-4\cdot3^{-k})u[k].
\]

 零拍为五，一拍为 \(19/6\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-36/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-38/)
