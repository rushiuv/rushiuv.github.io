{
  "title": "直流系数就是周期平均",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

将 \(\sin^2 t\) 展开为基函数 \(e^{j2nt}\) 的级数，求 \(F_0\)。

<div class="solve-flow" aria-label="推导顺序"><span>正弦平方</span><span>降幂</span><span>取常数</span></div>

## 原理与推导

一次完整周期内，每个非零次谐波的正负贡献抵消，只有常数保留下来。用降幂公式分离常数项。

\[
\sin^2 t=\tfrac12-\tfrac14e^{j2t}-\tfrac14e^{-j2t}
\]

## 结论与核对

所以 \(F_0=1/2\)。原正弦平均为零，但平方后负半波也向上，平均值随之改变。

---

北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-04/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-06/)
