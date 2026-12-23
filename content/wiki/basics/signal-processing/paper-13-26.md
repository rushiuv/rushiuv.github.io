{
  "title": "反馈权重稳定范围",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(H(z)=(1-kz^{-1}/4)/(1+kz^{-1}/3)\)，实数 \(k\) 如何取值才能稳定？

<div class="solve-flow" aria-label="推导顺序"><span>定位反馈极点</span><span>限定圆内</span><span>排除边界</span></div>

## 原理与推导

反馈每拍乘 \(-k/3\)。极点在 \(-k/3\)，非零 \(k\) 时不能和零点 \(k/4\) 抵消。因果稳定要求单位圆在外部收敛域内。

\[
|-k/3|<1\iff -3<k<3
\]

## 结论与核对

边界会出现不衰减的交替或恒定尾项。零增益时为直通，也在稳定范围内。

---

华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(2) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-25/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-27/)
