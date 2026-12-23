{
  "title": "积分器串联指数系统",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 26 页 · 原题 六2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

零初始理想积分器与 \(h_2=e^{-t}u(t)\) 串联，求总冲激响应并画图。

<div class="solve-flow" aria-label="推导顺序"><span>零点起步</span><span>累加指数</span><span>渐近一</span></div>

## 原理与推导

串联 LTI 的总响应是两个冲激响应卷积。阶跃与右边指数仅在非负时间重叠，所以总响应就是从零到当前时刻累积的指数面积。

\[
h(t)=u(t)\int_0^te^{-\tau}d\tau=(1-e^{-t})u(t)
\]

## 结论与核对

负半轴为零，原点从零开始，以初始斜率一上升，逐渐贴近一。曲线有界却不绝对可积，系统仍不满足 BIBO 稳定。

---

北京邮电大学 2021 · 信号与系统 · 题册第 26 页 · 原题 六2 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-23/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-25/)
