{
  "title": "冲激是否落在积分窗内",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

计算 \([-5,5]\) 上 \((t^2+2t+3)\delta(4-t/2)\) 的积分。

<div class="solve-flow" aria-label="推导顺序"><span>中心在八</span><span>窗口只到五</span><span>无贡献</span></div>

## 原理与推导

先找冲激中心，再决定是否抽取函数值。由 \(4-t/2=0\) 得 \(t=8\)，并有 

\[
\delta(4-t/2)=2\delta(t-8).
\]

 积分区间根本没有碰到该点。

## 结论与核对

积分为零。若区间包含 8 才需要乘以尺度修正因子二。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二3 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-10/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-12/)
