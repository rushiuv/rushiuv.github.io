{
  "title": "冲激积分完成后还保留冲激吗",
  "description": "中国科学院大学 2021 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\int_{\mathbb R}(t+\sin t)\delta(t-\pi/6)dt\)。

<div class="solve-flow" aria-label="推导顺序"><span>定位抽样点</span><span>计算正弦值</span><span>输出常数</span></div>

## 原理与推导

冲激位于积分区间内部，系数函数在该处连续。按抽样性质，积分结果就是系数函数在 \(\pi/6\) 的值，其中正弦为二分之一。

## 结论与核对

选 B，\(\pi/6+1/2\)。若只做乘积简化才保留冲激，定积分已经消去积分变量。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-02/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-04/)
