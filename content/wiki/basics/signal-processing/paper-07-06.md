{
  "title": "二阶有理式的逆变换",
  "description": "福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(1/(1-3z^{-1}+2z^{-2})\) 的逆 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>极点一和二</span><span>比较收敛半径</span><span>选择左右序列</span></div>

## 原理与推导

拆成 \(2/(1-2z^{-1})-1/(1-z^{-1})\)。在极点外侧展开用右边序列，在内侧展开用带负号的左边序列。按因果约定取 \(|z|>2\) 得

\[
x[n]=(2^{n+1}-1)u[n]
\]

## 结论与核对

未指定收敛域时，\(1<|z|<2\) 得 \(-2^{n+1}u[-n-1]-u[n]\)，\(|z|<1\) 得 \((1-2^{n+1})u[-n-1]\)。

---

福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一6 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-05/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-07/)
