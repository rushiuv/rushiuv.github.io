{
  "title": "半采样频率上的交替和",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二2(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

从第零拍开始的有限序列为 \(3,2,-2,-1\)，求其在 \(\Omega=\pi\) 的 DTFT。

<div class="solve-flow" aria-label="推导顺序"><span>半圈相位差</span><span>奇数拍反号</span><span>完全抵消</span></div>

## 原理与推导

每向后走一拍，指数权重旋转半圈，所以偶数拍乘正一，奇数拍乘负一。

\[
X(e^{j\pi})=3-2-2+1=0.
\]

## 结论与核对

该频点完全抵消。末项本来为负，乘负一后应为正。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二2(2) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-08/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-10/)
