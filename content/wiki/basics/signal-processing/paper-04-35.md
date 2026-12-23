{
  "title": "低通后包络的时间位置",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 28 页 · 原题 十二3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(\mathrm{Sa}(2\Omega_0t)\cos\omega_0t\) 乘 \(2\cos\omega_0t\)，再过截止角频率 \(2\Omega_0\)、单位增益、延时 \(t_0\) 的理想低通，\(\omega_0\gg\Omega_0>0\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>同步混频</span><span>去除二倍频</span><span>延时包络</span></div>

## 原理与推导

乘法产生包络本身和包络乘二倍载频两项。两个高频副本距原点最近的边缘为 \(2\omega_0-2\Omega_0\)，已在通带外。保留基带并乘线性相位，相当于整体平移。

\[
r(t)=\mathrm{Sa}(2\Omega_0(t-t_0))
\]

## 结论与核对

峰值仍为一，位于 \(t_0\)。本振前的二正好补偿两次余弦相乘的二分之一。

---

北京邮电大学 2021 · 信号与系统 · 题册第 28 页 · 原题 十二3 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-34/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-36/)
