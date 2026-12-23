{
  "title": "延时指数的起点",
  "description": "福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

按单边变换求 \(e^{-(s+\alpha)T}/(s+\alpha)\) 的拉普拉斯逆变换，\(T\ge0\)。

<div class="solve-flow" aria-label="推导顺序"><span>拆出延时</span><span>右移指数</span><span>修正幅度</span></div>

## 原理与推导

把分子拆成延时算子 \(e^{-sT}\) 和常数 \(e^{-\alpha T}\)。前者将原右边指数整体右移，后者调整开启时的幅值。

\[
x(t)=e^{-\alpha T}e^{-\alpha(t-T)}u(t-T)
\]

## 结论与核对

化简为 \(e^{-\alpha t}u(t-T)\)。开启时的右极限为 \(e^{-\alpha T}\)，没有重新从一出发。

---

福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一3 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-02/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-04/)
