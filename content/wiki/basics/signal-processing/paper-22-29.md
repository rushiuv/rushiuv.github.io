{
  "title": "两拍反馈的实现图",
  "description": "武汉理工大学 2021 年 · 第九题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(r[k]+3r[k-1]+2r[k-2]=e[k]\)，画框图。

![两拍反馈的实现图](/images/signal819/papers/paper-22-29.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入加法器</span><span>输出取样</span><span>两级延迟</span><span>两路负权回送</span></div>

## 原理与推导

先隔离当前值 \(r=e-3r[k-1]-2r[k-2]\)。让加法器输出直接作为系统输出，同时串入两个一拍延迟。第一和第二个延迟输出分别乘负三、负二回送原加法器。

## 结论与核对

零初态送入单位样值后，输出依次为一、负三、七。若误把反馈接到输入支路，就不会产生这个长尾。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-28/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-30/)
