{
  "title": "九成能量带宽",
  "description": "北京邮电大学 2021 年 · 第七题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x=e^{-\alpha t}u(t)\)，\(\alpha>0\)。求对称频带 \([-W,W]\) 容纳总能量九成的 \(W\)。

![九成能量带宽](/images/signal819/papers/paper-04-25.svg)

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

[← 上一问](/wiki/basics/signal-processing/paper-04-24/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-26/)
