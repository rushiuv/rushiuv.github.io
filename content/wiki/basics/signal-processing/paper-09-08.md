{
  "title": "理想低通与上升时间",
  "description": "广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

理想低通阶跃响应的上升时间是否与截止频率成正比？

<div class="solve-flow" aria-label="推导顺序"><span>带宽增大</span><span>横轴压缩</span><span>上升更快</span></div>

## 原理与推导

理想低通冲激响应为 \(\sin(\omega_ct)/(\pi t)\)。积分得到的阶跃形状只随 \(\omega_ct\) 变化，取固定两幅度间的时间差有

\[
t_r=C/\omega_c.
\]

## 结论与核对

错误。提高截止频率能保留更快的边沿变化，带宽加倍时上升时间减半。

---

广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一8 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-07/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-09/)
