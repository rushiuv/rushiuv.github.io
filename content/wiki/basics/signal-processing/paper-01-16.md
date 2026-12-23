{
  "title": "一阶微分方程的频响",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 16(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

稳定系统满足 \(y'+ay=x\)，其中 \(a>0\)。求频率响应。

<div class="solve-flow" aria-label="推导顺序"><span>复指数试探</span><span>导数变乘法</span><span>解出复增益</span></div>

## 原理与推导

用单位复指数试探系统。稳定系统的暂态消失后，输出只差一个复数倍。对这个输出求导，会把它乘以 \(j\omega\)。代回方程并约去共同的指数，得到 \(H(j\omega)(j\omega+a)=1\)。

\[
H(j\omega)=\frac1{a+j\omega}
\]

## 结论与核对

直流增益为 \(1/a\)，与恒定输入达到平衡后导数为零一致。频率越高，模越小，属于低通。

---

北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 16(1) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-15/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-17/)
