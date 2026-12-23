{
  "title": "一阶递推偏爱低频还是高频",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 52 页 · 原题 六3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

稳定因果系统 \(y[n]=x[n]+ay[n-1]\)，实数 \(|a|<1\)，按符号判断滤波特性。

<div class="solve-flow" aria-label="推导顺序"><span>直流同相</span><span>比较反馈符号</span><span>高频反相</span></div>

## 原理与推导

在单位圆代入系统函数，幅度平方为

\[
|H|^2=\frac1{1+a^2-2a\cos\omega}
\]

角频率由零走向 \(\pi\)，余弦由一降到负一。正系数时分母变大，负系数时分母变小。

## 结论与核对

正系数低通，负系数高通，零系数全频直通。靠近正负一只会增强选择性，分类无需等到接近边界。

---

国防科技大学 2021 · 信号与系统 · 题册第 52 页 · 原题 六3 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-40/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-42/)
