{
  "title": "倍角频率的周期折返",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 三5(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

数字高通 \(H\) 在主值区间的 \(|\Omega|>\pi/2\) 取一，其余为零。作 \(G(z)=H(z)H(z^2)\) 的频响。

![倍角频率的周期折返](/images/signal819/papers/paper-03-32.svg)

<div class="solve-flow" aria-label="推导顺序"><span>高通频带</span><span>倍角压缩折返</span><span>两块对称矩形</span></div>

## 原理与推导

先将第二项写为 \(H(e^{j2\Omega})\)。当正频率从零走到 \(\pi\)，倍角走完一圈，故它只在 \(\pi/4<\Omega<3\pi/4\) 通过。再与第一项的高通区取交集，负频轴镜像。

## 结论与核对

\[
G(e^{j\Omega})=1\quad(\pi/2<|\Omega|<3\pi/4).
\]

 其余为零并周期延拓，边界按原高通约定。靠近 \(\pi\) 的倍角已折回零频。

---

北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 三5(2) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-31/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-33/)
