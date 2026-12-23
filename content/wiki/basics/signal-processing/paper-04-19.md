{
  "title": "双边指数的尖顶",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 26 页 · 原题 四1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对 \(\alpha>0\) 画 \(f(t)=e^{-\alpha|t|}\)。

<div class="solve-flow" aria-label="推导顺序"><span>左尾渐升</span><span>零时刻峰值一</span><span>右尾渐降</span></div>

## 原理与推导

把绝对值在零点拆开。左侧为 \(e^{\alpha t}\)，从零附近升到一。右侧为 \(e^{-\alpha t}\)，从一衰减到零。

\[
f(\pm1/\alpha)=e^{-1}
\]

## 结论与核对

在两侧各标一个时间常数。零点左右斜率分别为 \(\alpha\) 和 \(-\alpha\)，峰顶有尖角。

---

北京邮电大学 2021 · 信号与系统 · 题册第 26 页 · 原题 四1 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-18/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-20/)
