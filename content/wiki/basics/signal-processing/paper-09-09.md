{
  "title": "半波反对称的平均值",
  "description": "广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

只有奇次谐波的半波反对称信号是否无直流？

<div class="solve-flow" aria-label="推导顺序"><span>前半周面积</span><span>后半周反号</span><span>平均值为零</span></div>

## 原理与推导

条件 \(f(t+T/2)=-f(t)\) 使后半周积分与前半周恰好相反。

\[
C_0=\frac1T\int_0^{T/2}[f(t)+f(t+T/2)]dt=0.
\]

## 结论与核对

正确。半周期平移反号不要求时间反射反号，它和奇函数是不同概念。

---

广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一9 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-08/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-10/)
