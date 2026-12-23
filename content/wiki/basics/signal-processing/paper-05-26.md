{
  "title": "不同整数移位的 sinc 为什么正交",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 九 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

取 \(\operatorname{sinc}(v)=\sin(\pi v)/(\pi v)\)，\(\omega_0>0\)。求 \(\operatorname{sinc}(2\omega_0t-n)\) 与 \(\operatorname{sinc}(2\omega_0t-m)\) 在实轴上的乘积积分，\(m,n\) 为整数。

<div class="solve-flow" aria-label="推导顺序"><span>矩形频谱</span><span>相位作差</span><span>积分整圈</span><span>正交判定</span></div>

## 原理与推导

两项的谱都是高度 \(1/(2\omega_0)\)、半宽 \(2\pi\omega_0\) 的矩形，只相差线性相位。帕塞瓦尔内积中第二项取共轭，令 \(v=\omega/(2\omega_0)\)，可得 

\[
I=\frac1{4\pi\omega_0}\int_{-\pi}^{\pi}e^{j(m-n)v}\,dv
\]

## 结论与核对

当两序号不同，复指数走完非零整数圈而抵消。两者相同则积分核恒为 1，故 \(I=\delta[m-n]/(2\omega_0)\)。非整数间距一般不正交。

---

电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 九 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-25/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)
