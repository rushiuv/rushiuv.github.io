{
  "title": "九成能量带宽",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 27 页 · 原题 七 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x=e^{-\alpha t}u(t)\)，\(\alpha>0\)。求对称频带 \([-W,W]\) 容纳总能量九成的 \(W\)。

<div class="solve-flow" aria-label="推导顺序"><span>时域总能量</span><span>频域积分</span><span>反求带宽</span></div>

## 原理与推导

时域平方积分得 \(E=1/(2\alpha)\)。频谱为 \(1/(\alpha+j\omega)\)，故双边能量密度是偶函数。正半边积分乘二再除以 \(2\pi\) 得

\[
E_W=\frac1{\pi\alpha}\arctan(W/\alpha)
\]

令它等于 \(0.9E\)，则反正切角为 \(0.45\pi\)。

## 结论与核对

\[
W=\alpha\tan(0.45\pi)\approx6.314\alpha
\]

这是单侧边界。取 \(W=\alpha\) 时只包含一半能量，可见谱尾不能忽略。

---

北京邮电大学 2021 · 信号与系统 · 题册第 27 页 · 原题 七 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-24/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-26/)
