{
  "title": "并联电感的零状态电流",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 18(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

1 H 电感与 1 Ω 电阻并联，电流源注入 \(e^{-2t}u(t)\)，求初始电流为零时的电感电流 \(y\)。

<div class="solve-flow" aria-label="推导顺序"><span>并联同压</span><span>列支路电流</span><span>解一阶方程</span><span>两个指数之差</span></div>

## 原理与推导

同一电压作用在两支路。电感电压为 \(y'\)，数值上等于电阻电流。由电流守恒 \(y'+y=f\)。零状态下变换后分解为

\[
Y=\frac1{(s+1)(s+2)}=\frac1{s+1}-\frac1{s+2}
\]

## 结论与核对

\(y=(e^{-t}-e^{-2t})u(t)\)。初值为零，初始斜率为 1，电流先升后降，最终没有残留。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 18(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-24/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-26/)
