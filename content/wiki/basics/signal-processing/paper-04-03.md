{
  "title": "离散冲激的抽取",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散序列 \(\delta[2n]=A\delta[n]\)，求 \(A\)。

<div class="solve-flow" aria-label="推导顺序"><span>检查下标</span><span>保留零点</span><span>幅值为一</span></div>

## 原理与推导

离散冲激只检验整数下标是否为零。要使 \(2n=0\)，唯一的整数解是零，此处的值仍为一。对任何非零整数，两边都取零。

\[
A=\delta[0]=1
\]

## 结论与核对

连续冲激要在积分换元时保面积，才有二分之一的系数。离散抽取保留了零号样点，不存在积分尺度变化。

---

北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一3 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-02/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-04/)
