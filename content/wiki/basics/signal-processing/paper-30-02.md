{
  "title": "折线微分怎样画冲激箭头",
  "description": "中国石油大学 2021 年 · 第一题第2小题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号从零在 \(t=-2\) 跳至 1，直线上升到 \((0,2)\)，再直线降至 \((2,1)\) 并跳回零。画导数。

![折线微分怎样画冲激箭头](/images/signal819/papers/paper-30-02.svg)

<div class="solve-flow" aria-label="推导顺序"><span>先看直线斜率</span><span>画正负平台</span><span>补跳变箭头</span></div>

## 原理与推导

先忽略两个跳点，每一段直线的斜率就是导数的高度。左半段每两秒升 1，右半段每两秒降 1。再把跳变补成冲激，箭头标的是跳变面积。

## 结论与核对

在 \((-2,0)\) 画高 \(1/2\) 的水平线，在 \((0,2)\) 画高 \(-1/2\) 的水平线，其余为零。\(-2\) 处向上标 1，\(2\) 处向下标负 1。顶部连续，不能添冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-01/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-03/)
