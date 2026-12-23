{
  "title": "衰减余弦的共轭极点",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(0.8^n\cos(\pi n/4)u[n]\) 的 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>余弦拆分</span><span>双路等比和</span><span>共轭极点</span></div>

## 原理与推导

将余弦拆成转向相反的两个复指数，各占一半。令 \(a=0.8e^{j\pi/4}\)，两支的等比公比分别为 \(az^{-1}\) 与 \(a^*z^{-1}\)。相加通分得

\[
X(z)=\frac{1-0.4\sqrt2 z^{-1}}{1-0.8\sqrt2 z^{-1}+0.64z^{-2}}
\]

## 结论与核对

两支都从零开始，故 \(|z|>0.8\)。令 \(z\) 趋于无穷，结果为一，与首样点相同。

---

北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一4 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-03/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-05/)
