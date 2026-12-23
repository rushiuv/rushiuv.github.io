{
  "title": "左边序列的负号与收敛圆",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 8 页 · 原题 8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(x[n]=-(-1/2)^nu[-n-1]\) 的双边 Z 变换和收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>负下标</span><span>换正整数求和</span><span>检查公比</span><span>圆内收敛</span></div>

## 原理与推导

序列仅在负下标有值。令 \(m=-n\)，第一项从 1 起，公比是 \(-2z\)。

\[
X(z)=-\sum_{m=1}^{\infty}(-2z)^m=\frac{z}{z+1/2}
\]

几何级数要求公比的模小于 1，因此在极点所在圆的内部收敛。

## 结论与核对

选 C，\(|z|<1/2\)。在原点附近展开首项为 \(2z\)，对应 \(x[-1]=2\)。同一分式若取外部，会给出另一串样点。

---

北京工业大学 2021 · 信号与系统 · 题册第 8 页 · 原题 8 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-07/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-09/)
