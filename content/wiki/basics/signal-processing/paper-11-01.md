{
  "title": "单位阶跃的奇分量",
  "description": "海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(u(t)\) 的奇对称部分。

<div class="solve-flow" aria-label="推导顺序"><span>左右镜像</span><span>相减</span><span>折半</span></div>

## 原理与推导

把函数与镜像相减，偶对称部分抵消，奇对称部分会加倍，所以还要除以二。正时间上阶跃值为 1，镜像为 0，负时间上交换。

## 结论与核对

\[
u_o(t)=[u(t)-u(-t)]/2=\operatorname{sgn}(t)/2
\]

原点处两个数相同，差必为零。

---

海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 一1 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-02/)
