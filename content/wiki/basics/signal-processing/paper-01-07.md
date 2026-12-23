{
  "title": "二阶系统通带落在哪里",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 8 页 · 原题 7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(H(s)=s/(s^2+3s+2)\)，判断滤波类型。

![二阶系统通带落在哪里](/images/signal819/papers/paper-01-07.svg)

<div class="solve-flow" aria-label="推导顺序"><span>直流为零</span><span>中频出现峰值</span><span>高频衰减</span></div>

## 原理与推导

分母分解成 \((s+1)(s+2)\)，分子在直流处为零。频率很高时分母比分子多一阶，幅度也趋向零。中间频率有非零响应。为了找到最强处，把模平方的分子分母同除以 \(\omega^2\)。

\[
|H(j\omega)|^2=\frac{1}{\omega^2+5+4/\omega^2}
\]

正频率上分母在 \(\omega^2=2\) 最小。

## 结论与核对

选 C，带通。峰值在 \(\sqrt2\) rad/s，增益为 \(1/3\)。若把分子改成常数，直流零点就会消失。

---

北京工业大学 2021 · 信号与系统 · 题册第 8 页 · 原题 7 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-06/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-08/)
