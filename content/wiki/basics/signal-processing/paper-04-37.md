{
  "title": "周期矩形脉冲的第 2021 次谐波",
  "description": "北京邮电大学 2021 · 第十三题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第十三题第2小题

信号

\[
\begin{aligned}&x(t)=[u(t+0.5)-u(t-0.5)]\\&\quad *\sum_{n=-\infty}^{\infty}\delta(t-2n)\end{aligned}
\]

这里 \(n\) 为整数，则该信号的第 2021 次谐波分量可表示为＿＿。

## 解题过程

单位高度、宽一、以原点为中心的矩形与间隔二的单位冲激列卷积，求第 2021 次实谐波。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　卷积每隔二复制一次矩形，基频为 \(\pi\)。

**第 3 步**　只需在一周期内的非零区间计算系数。

**第 4 步**

\[
c_k=\tfrac12\int_{-1/2}^{1/2}e^{-jk\pi t}dt=\frac{\sin(k\pi/2)}{k\pi}
\]

因 \(2021=4\times505+1\)，分子为一。

## 作答

正负频率合成得

\[
2\cos(2021\pi t)/(2021\pi)
\]

只取正频系数会少一个因子二。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-36/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-38/)
