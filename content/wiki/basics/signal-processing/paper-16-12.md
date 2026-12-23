{
  "title": "按题面负极点求因果序列",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一12 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(F=z^2/[(z+1)(z+2)]\)，已知序列因果，求 \(f[n]\)。

<div class="solve-flow" aria-label="推导顺序"><span>读两个负极点</span><span>外域展开</span><span>检验交替符号</span></div>

## 原理与推导

两极点分别在负一和负二。对 \(F/z\) 作部分分式，留数为负一和二。因果性选取 \(|z|>2\)。

\[
f[n]=[2(-2)^n-(-1)^n]u[n]
\]

## 结论与核对

首两项为一、负三。参考解把第二个因子写成 \(z-2\)，对应不同系统，按本卷题面应保留负二极点。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一12 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-11/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-13/)
