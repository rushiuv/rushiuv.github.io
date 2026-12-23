{
  "title": "接通瞬间为什么多出冲激",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

微分器输入为 \(e^{-2t}u(t)\)。求包含零时刻的完整输出。

<div class="solve-flow" aria-label="推导顺序"><span>找跳变</span><span>算连续段斜率</span><span>补冲激</span><span>检查总面积</span></div>

## 原理与推导

指数段在正时间光滑，斜率为负。接通时信号从零跳到一，导数还必须包含面积为一的冲激。按乘积法则，阶跃的导数为冲激，冲激前的指数只取零点值。

\[
y(t)=\delta(t)-2e^{-2t}u(t)
\]

## 结论与核对

积分核对时整条导数面积应为零，因为输入在两端都趋零。正冲激的面积一正好抵消后面的负面积。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 1 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-02/)
