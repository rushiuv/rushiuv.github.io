{
  "title": "两个衰减项的极点与稳定性",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三4(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(h(t)=(3e^{-t}-2e^{-3t})u(t)\)，求系统函数、因果性和稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>右边指数</span><span>收敛域交集</span><span>包含虚轴</span></div>

## 原理与推导

阶跃限定右边信号，逐项积分后取收敛域交集。

\[
H(s)=\frac3{s+1}-\frac2{s+3}=\frac{s+7}{(s+1)(s+3)}.
\]

 收敛域为 \(\Re s>-1\)，包括整条虚轴，且负时间响应为零。

## 结论与核对

系统因果且稳定。直接估计绝对积分不超过 \(3+2/3\)，也可独立证明稳定性。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三4(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-27/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-29/)
