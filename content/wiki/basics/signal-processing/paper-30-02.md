{
  "title": "折线微分怎样画冲激箭头",
  "description": "中国石油大学 2021 · 第一题第2小题(a) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第2小题(a)

已知信号 \(f(t)\) 的波形如下图所示，画出

\[
\frac{df(t)}{dt}
\]

 的波形，并写出

\[
\frac{df(t)}{dt}
\]

 的解析表达式（注，不能采用分段表达的形式）。

![题图](/images/signal819/diagrams/30-02.svg)

**本题各问**　**折线微分怎样画冲激箭头**　·　[用阶跃统一写出折线导数](/wiki/basics/signal-processing/paper-30-03/)

## 解题过程

**本问**　折线微分怎样画冲激箭头

信号从零在 \(t=-2\) 跳至 1，直线上升到 \((0,2)\)，再直线降至 \((2,1)\) 并跳回零。画导数。

**第 1 步**　斜段和跳变分开处理。前半段斜率为 \((2-1)/2\)，后半段斜率为 \((1-2)/2\)。左端跳高 1，右端跳低 1，中心只变斜率而不跳变。这四个数据可直接用于微分图和阶跃式。

**第 2 步**　先忽略两个跳点，每一段直线的斜率就是导数的高度。

**第 3 步**　左半段每两秒升 1，右半段每两秒降 1。

**第 4 步**　再把跳变补成冲激，箭头标的是跳变面积。

![折线微分怎样画冲激箭头](/images/signal819/papers/paper-30-02.svg)

## 作答

在 \((-2,0)\) 画高 \(1/2\) 的水平线，在 \((0,2)\) 画高 \(-1/2\) 的水平线，其余为零。\(-2\) 处向上标 1，\(2\) 处向下标负 1。顶部连续，不能添冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-01/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-03/)
