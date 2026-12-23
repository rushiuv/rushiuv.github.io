{
  "title": "用门函数截取斜线",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 三1(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号在 \(t=-6\) 从零跳至三，直线降到原点，另在 \(t=3\) 有权重二的冲激，其余为零。写出表达式。

<div class="solve-flow" aria-label="推导顺序"><span>确定直线</span><span>阶跃截窗</span><span>加独立冲激</span></div>

## 原理与推导

从两端点计算斜率为负二分之一，直线过原点，截距为零。用阶跃差限制直线的作用区间。冲激与连续段独立相加。

\[
x(t)=-\tfrac t2[u(t+6)-u(t)]+2\delta(t-3)
\]

## 结论与核对

检验总面积，三角形贡献九，冲激贡献二，合计十一。

---

国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 三1(1) · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-22/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-24/)
