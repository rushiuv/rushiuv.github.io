{
  "title": "由两项衰减指数检查稳定性",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 五2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H(s)=s/[(s+2)(s+3)]\)，求冲激响应并判断稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>计算留数</span><span>选右边指数</span><span>绝对积分有界</span></div>

## 原理与推导

分别乘去 \(s+2\) 和 \(s+3\)，再代入对应极点，得到留数 −2 和 3。因果性指明两项均为右边指数。

\[
h(t)=(-2e^{-2t}+3e^{-3t})u(t)
\]

## 结论与核对

两项绝对积分之和为 2，故整体绝对积分不超过 2，系统稳定。带符号积分为零对应直流抑制，不能用它代替绝对积分。

---

电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 五2 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-16/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-18/)
