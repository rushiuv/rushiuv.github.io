{
  "title": "离散稳定性用积分还是求和",
  "description": "海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 二4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

能否用连续积分 \(\int|h(t)|dt<\infty\) 判断离散 LTI 系统的有界输入有界输出稳定性？

<div class="solve-flow" aria-label="推导顺序"><span>离散卷积</span><span>三角不等式</span><span>绝对求和</span></div>

## 原理与推导

离散输出是逐拍加权和。若输入幅值不超过 \(M\)，由三角不等式，输出不超过 \(M\sum_n|h[n]|\)。反过来可以选择有界输入抵消各项相位，使某一时刻的输出达到绝对和。

## 结论与核对

原判据不适用。离散系统的充要条件为

\[
\sum_{n=-\infty}^{\infty}|h[n]|<\infty
\]

---

海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 二4 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-08/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-10/)
