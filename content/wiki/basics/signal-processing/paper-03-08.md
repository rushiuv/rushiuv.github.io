{
  "title": "直流频点的权重",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二2(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

序列从第零拍起为 \(3,2,-2,-1\)，其余为零，求 DTFT 的零频值。

<div class="solve-flow" aria-label="推导顺序"><span>频率取零</span><span>权重全为一</span><span>求和得二</span></div>

## 原理与推导

将 \(\Omega=0\) 代入 \(\sum_k x[k]e^{-j\Omega k}\)，每一项相位因子都等于一。于是 

\[
X(e^{j0})=3+2-2-1=2.
\]

## 结论与核对

结果是 2。这里求有限序列的和，不需要除以长度。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二2(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-07/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-09/)
