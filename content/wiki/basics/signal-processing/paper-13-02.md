{
  "title": "两项离散余弦的周期与功率",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(x[n]=\cos(9\pi n/5)+\cos(3\pi n/4)\) 的周期和信号类型。

<div class="solve-flow" aria-label="推导顺序"><span>周期十和八</span><span>公共周期四十</span><span>平均功率一</span></div>

## 原理与推导

把角频率除以 \(2\pi\)，约分得每拍 \(9/10\) 周和 \(3/8\) 周，单项周期为十和八。两组频率不重叠，共同周期为最小公倍数。

\[
N=40,\qquad P=\tfrac12+\tfrac12=1
\]

## 结论与核对

是功率信号。每四十拍两余弦正交，平方和贡献四十，重复无穷次后能量发散。

---

华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-01/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-03/)
