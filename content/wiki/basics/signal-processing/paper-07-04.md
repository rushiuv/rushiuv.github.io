{
  "title": "两个指数差除以时间",
  "description": "福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((e^{-3t}-e^{-2t})/t\) 的单边拉普拉斯变换。

<div class="solve-flow" aria-label="推导顺序"><span>合并奇点</span><span>改为参数积分</span><span>对数差</span></div>

## 原理与推导

先合起来再积分，单独两项在原点都发散。注意对参数 \(a\) 求导有 \(\partial_a e^{-at}=-te^{-at}\)，所以原信号等于 \(-\int_2^3e^{-at}da\)。

\[
X(s)=-\int_2^3\frac{da}{s+a}=\ln\frac{s+2}{s+3}
\]

## 结论与核对

收敛半平面 \(\Re s>-2\)。对实正 \(s\) 结果应为负，这可检查对数内的比值是否写反。

---

福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一4 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-03/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-05/)
