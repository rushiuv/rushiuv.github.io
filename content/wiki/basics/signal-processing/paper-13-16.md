{
  "title": "单边指数回声是否有有限带宽",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 七(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x=e^{-\alpha t}u(t)\)，\(\alpha>0\)，接收 \(s=x+\alpha x(t-t_0)\)。要求抗混叠截止频率等于接收带宽，求该值。

<div class="solve-flow" aria-label="推导顺序"><span>指数无限谱</span><span>检查分子最小值</span><span>区分首零和截止</span></div>

## 原理与推导

指数谱没有有限截止，加入回声后

\[
|S|^2=\frac{1+\alpha^2+2\alpha\cos(\omega t_0)}{\alpha^2+\omega^2}
\]

分子最小为 \((1-\alpha)^2\)。除 \(\alpha=1\) 外连零点都没有。即使取一，也只有孤立零点。

## 结论与核对

严格带宽无穷大。若特别定义首零带宽，只有 \(\alpha=1\) 且 \(t_0>0\) 时才有首零 \(\pi/t_0\)，其后仍有频谱。工程截止值需另给允许失真标准。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 七(2) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-15/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-17/)
