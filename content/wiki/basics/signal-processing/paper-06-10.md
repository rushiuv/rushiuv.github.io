{
  "title": "左序列为何带负号",
  "description": "东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

序列在 \(n\ge0\) 为 \(a^n/4\)，在 \(n<0\) 为 \(2b^n/3\)，给 \(a<b\)，求双边 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>正侧向外收敛</span><span>负侧向内收敛</span><span>取公共圆环</span></div>

## 原理与推导

正侧是公比 \(a/z\) 的级数。负侧令 \(m=-n\)，从一开始累加 \((z/b)^m\)，因而和为 \(z/(b-z)\)。

\[
X(z)=\frac{1/4}{1-az^{-1}}-\frac{2/3}{1-bz^{-1}}.
\]

## 结论与核对

须有 \(|a|<|z|<|b|\)。若只知实数大小，不能保证交集存在，例如 \(a=-3,b=2\)。负侧要求 \(b\ne0\)。

---

东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二5 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-09/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-11/)
