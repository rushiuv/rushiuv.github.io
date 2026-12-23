{
  "title": "偶频谱对应的原点斜率",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 11 页 · 原题 22(a2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

频谱是以零为中心的实偶阶梯，在内半带高 \(\sqrt\pi/2\)，外半带高 \(\sqrt\pi\)，带边为 1。求 \(x'(0)\)。

![偶频谱对应的原点斜率](/images/signal819/papers/paper-01-27.svg)

<div class="solve-flow" aria-label="推导顺序"><span>实偶频谱</span><span>乘带符号频率</span><span>奇函数积分</span><span>斜率为零</span></div>

## 原理与推导

逆变换里的每支指数对时间求导后会多出 \(j\omega\)。原点代入使所有指数等于 1，因此只需算带符号的一阶矩。

\[
x'(0)=\frac1{2\pi}\int_{-1}^{1}j\omega X(\omega)d\omega
\]

在对称频点，谱值相同，乘上的频率正负相反，两两抵消。

## 结论与核对

斜率为零。实偶频谱产生光滑偶函数，这也能从时域对称性独立验证。

---

北京工业大学 2021 · 信号与系统 · 题册第 11 页 · 原题 22(a2) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-26/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-28/)
