{
  "title": "三种响应中有没有稳定的一种",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 26(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统在 1 和 0.5 处各有单极点，分子为 \((1+z^{-1})^2\)。是否存在 BIBO 稳定的收敛域？

<div class="solve-flow" aria-label="推导顺序"><span>检查约消</span><span>单位圆仍有极点</span><span>尾项不衰减</span><span>绝对和发散</span></div>

## 原理与推导

离散 LTI 系统稳定要求冲激响应绝对可和，这会保证整个单位圆上的变换都收敛。分子在 \(z=1\) 等于 4，无法抵消该极点。无论从哪一侧展开，这个极点总会留下一条永不衰减的尾巴。

\[
\sum_n|h[n]|=\infty
\]

## 结论与核对

三个区域都不稳定。单位圆恰好是边界也不够，必须整圈属于收敛域。

---

北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 26(2) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-37/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-39/)
