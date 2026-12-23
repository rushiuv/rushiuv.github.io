{
  "title": "并联 RL 分流器的幅频图",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 18(3a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

1 H 电感并联 1 Ω 电阻，输入为总电流，输出为电感电流。求并画出幅频响应。

![并联 RL 分流器的幅频图](/images/signal819/papers/paper-32-27.svg)

<div class="solve-flow" aria-label="推导顺序"><span>比较导纳</span><span>写分流比</span><span>复数取模</span><span>低通曲线</span></div>

## 原理与推导

正弦稳态下，电阻电流与电感电流之比为 \(j\omega L/R\)。总电流多出一份电感电流，故 \(H=1/(1+j\omega)\)。取复数的长度即得

\[
|H|=\frac1{\sqrt{1+\omega^2}}
\]

## 结论与核对

曲线关于原点的纵轴对称，零频增益 1，正负 1 rad/s 处降至 \(1/\sqrt2\)。高频时电感阻抗大，多数电流走电阻。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 18(3a) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-26/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-28/)
