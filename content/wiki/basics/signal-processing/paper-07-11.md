{
  "title": "两路同时压缩的卷积",
  "description": "福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 三2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f_1=e^{-\alpha t}u(t),f_2=u(t)\)，\(\alpha>0\)。求 \(f_1(2t)*f_2(2t)\)。

<div class="solve-flow" aria-label="推导顺序"><span>衰减加速</span><span>积分微元改变</span><span>终值减半</span></div>

## 原理与推导

正比例缩放不改变阶跃开关位置，但指数的衰减常数加倍。给定非负时间，积分仍从零到当前。

\[
y(t)=u(t)\int_0^te^{-2\alpha\tau}d\tau=\frac{1-e^{-2\alpha t}}{2\alpha}u(t)
\]

## 结论与核对

与原卷积相比既压缩时间又减半幅值。把积分变量替换成 \(2\tau\) 时，微元带来的二分之一不能省。

---

福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 三2 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-10/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-12/)
