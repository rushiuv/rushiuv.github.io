{
  "title": "从抽头位置读单位样值响应",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

三个单位延时串接，输入、一级末、三级末分别乘 \(1,-5,8\) 后求和。求单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>零拍取一</span><span>一拍负五</span><span>三拍取八</span></div>

## 原理与推导

给输入一个零号单位脉冲。经过每个延时器，它的出现时间都向右移一个样点。二级末没有引到加法器，因此该处权重是零。

\[
h[n]=\delta[n]-5\delta[n-1]+8\delta[n-3]
\]

## 结论与核对

从零号起依次为 \(1,-5,0,8\)，之后全零。检查直流增益等于各权重和四。

---

北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一8 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-07/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-09/)
