{
  "title": "双路径的输出上界",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 21(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两路正权重 \(\alpha_i\) 乘上各自延迟 \(\tau_i>0\) 的输入再相加。证明 BIBO 稳定。

<div class="solve-flow" aria-label="推导顺序"><span>输入有界</span><span>延迟不改变界</span><span>两路上界相加</span></div>

## 原理与推导

稳定性要求任意有界输入都产生有界输出。设输入的绝对值始终不超过有限值 \(M\)，延迟只是改变取样时刻，不会提高这个上界。由三角不等式可得

\[
|y(t)|\le(\alpha_1+\alpha_2)M
\]

这个常数与时刻无关，因而能管住整条输出。

## 结论与核对

稳定。用常值输入 \(M\) 就能达到上界。即便系数之和大于 1，也只是放大有界信号，不能据此判不稳定。

---

北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 21(3) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-24/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-26/)
