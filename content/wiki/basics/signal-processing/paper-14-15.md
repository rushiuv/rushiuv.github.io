{
  "title": "卷积在第五秒的重叠区",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f_1(t)\) 在 0 至 4 为 \(4-t\)，\(f_2(t)\) 在 2 至 4 为 1，其余均为零，求卷积在 5 处的值。

<div class="solve-flow" aria-label="推导顺序"><span>反转平移</span><span>取一到三</span><span>梯形面积</span></div>

## 原理与推导

反转平移后，\(f_2(5-\tau)\) 要求 \(2\le5-\tau\le4\)，即 \(1\le\tau\le3\)。这段完全落在第一信号支集内。

## 结论与核对

\[
\int_1^3(4-\tau)d\tau=4
\]

也可用梯形两端高度 3 和 1、宽度 2 验算。

---

昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二5 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-14/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-16/)
