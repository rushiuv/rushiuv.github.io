{
  "title": "周期系数对应的冲激列",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 四(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x\) 周期三，傅里叶级数系数满足 \(a_k=a_{k+2}=a_{-k}\)。在 \([-0.5,0.5]\) 与 \([0.5,2]\) 的积分分别为一、三。求 \(x\)。

<div class="solve-flow" aria-label="推导顺序"><span>系数两拍重复</span><span>间距一点五</span><span>交替权重一和三</span></div>

## 原理与推导

系数平移两位不变，相当于 \((1-e^{j4\pi t/3})x(t)=0\)。非零支撑只能落在 \(1.5\) 的整数倍处。每周期有两种冲激，题给区间分别套住零点与一点五。

\[
x(t)=\sum_{m\in\mathbb Z}[\delta(t-3m)+3\delta(t-3m-1.5)]
\]

## 结论与核对

系数为 \([1+3(-1)^k]/3\)，同时满足两周期和偶对称。这是广义信号，不能把冲激面积当普通高度。

---

华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 四(1) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-07/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-09/)
