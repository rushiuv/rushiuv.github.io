{
  "title": "冲激相乘的抽取关系",
  "description": "广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 二1(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定在原点连续的信号 \(f(t)\)，写它与单位冲激相乘的关系。

<div class="solve-flow" aria-label="推导顺序"><span>定位原点</span><span>取幅度</span><span>冲激面积加权</span></div>

## 原理与推导

对任意测试函数 \(g\)，积分 \(\int f(t)g(t)\delta(t)dt\) 只得到 \(f(0)g(0)\)，因此

\[
f(t)\delta(t)=f(0)\delta(t).
\]

## 结论与核对

结果仍是冲激，面积变成原点函数值。只有再积分才得到一个标量。

---

广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 二1(1) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-10/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-12/)
