{
  "title": "延迟五秒是否改变复振荡",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 三(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(x=e^{j2\pi t/5}\)，与 \(h_1=2\delta(t-5)\) 卷积，求 \(z\)。

<div class="solve-flow" aria-label="推导顺序"><span>冲激平移</span><span>一整周期</span><span>幅度加倍</span></div>

## 原理与推导

延迟冲激卷积将原波形整体右移，再乘冲激权重。该信号周期正好五秒，延迟只带来完整一圈相位。

\[
z(t)=2e^{j2\pi(t-5)/5}=2e^{j2\pi t/5}
\]

## 结论与核对

幅度翻倍，相位等效不变。若延迟不是整数周期，则必须保留相位因子。

---

华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 三(1) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-04/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-06/)
