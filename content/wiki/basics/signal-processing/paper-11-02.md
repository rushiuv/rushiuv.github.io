{
  "title": "序列能量在频域怎样计算",
  "description": "海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

写出平方可和序列 \(x[n]\) 与其 DTFT 的帕塞瓦尔等式。

<div class="solve-flow" aria-label="推导顺序"><span>频谱乘共轭</span><span>周期积分</span><span>保留同索引项</span></div>

## 原理与推导

展开频谱与其共轭的乘积，各项含有形如 \(e^{j(m-n)\omega}\) 的因子。在一个周期积分，只有相同索引的项留下 \(2\pi\)。两边同除这个周期长度。

## 结论与核对

\[
\sum_n|x[n]|^2=\frac1{2\pi}\int_{-\pi}^{\pi}|X(e^{j\omega})|^2d\omega
\]

只积一个周期。单位样值在两侧的能量都为 1。

---

海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-01/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-03/)
