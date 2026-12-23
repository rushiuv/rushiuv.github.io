{
  "title": "采样后频谱一定连续吗",
  "description": "广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

在满足采样定理时，抽样信号的频谱是否为周期连续谱？

<div class="solve-flow" aria-label="推导顺序"><span>原谱类型</span><span>等间距复制</span><span>连续性看原谱</span></div>

## 原理与推导

周期冲激列乘原信号，使原谱按 \(\omega_s\) 复制。若原谱为普通连续带限函数，副本不重叠且保持连续。

\[
X_s=\frac1T\sum_m X(j(\omega-m\omega_s)).
\]

## 结论与核对

按普通连续谱前提判对。若输入是单频余弦，原谱为一对冲激，满足采样率条件仍得到周期线谱，故不能脱离前提。

---

广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-01/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-03/)
