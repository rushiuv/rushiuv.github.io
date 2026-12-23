{
  "title": "衰减序列的因果性与稳定性",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 26 页 · 原题 五1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散 LTI 系统 \(h[n]=0.8^nu[n]\)。画图并判断因果和稳定。

<div class="solve-flow" aria-label="推导顺序"><span>仅右边有样点</span><span>逐拍衰减</span><span>绝对和为五</span></div>

## 原理与推导

在零号起依次画高度为 \(1,0.8,0.64,0.512\) 的离散竖线，零号以前全为零，因此卷积只用现在和过去的输入。

\[
\sum_n|h[n]|=\sum_{n=0}^\infty0.8^n=5
\]

## 结论与核对

因果且 BIBO 稳定。若输入绝对值不超过一，输出绝对值不超过五，说明无限长尾部也能有有限总影响。

---

北京邮电大学 2021 · 信号与系统 · 题册第 26 页 · 原题 五1 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-20/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-22/)
