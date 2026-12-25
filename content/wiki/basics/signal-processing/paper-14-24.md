{
  "title": "全整数谐波梳乘余弦再低通",
  "description": "昆明理工大学 2021 · 第四题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题

如下图所示系统，已知

\[
f(t)=\sum_{n=-\infty}^\infty e^{jn\Omega t}
\]

（其中 \(\Omega=1\) rad/s，\(n=0,\pm1,\pm2,\ldots\)），\(s(t)=\cos t\)，系统的频率响应为

\[
H(j\omega)=\begin{cases}e^{-j\pi\omega/3},&|\omega|<1.5\ \mathrm{rad/s}\\0,&|\omega|>1.5\ \mathrm{rad/s}\end{cases}
\]

求系统的响应。

![题图](/images/signal819/diagrams/14-24.svg)

## 解题过程

\[
f(t)=\sum_{n\in\mathbb Z}e^{jnt}
\]

 乘 \(\cos t\)，再通过 \(|\omega|<1.5\) 时为 \(e^{-j\pi\omega/3}\)、其余为零的滤波器。求时域输出。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　余弦把每个整数谐波向左右各移一格、幅度减半。

**第 3 步**　任一整数位置都收到两份一半，系数仍为 1。

**第 4 步**　低通只留 −1、0、1 三项，再分别乘相位因子。

## 作答

\[
y(t)=1+2\cos(t-\pi/3)
\]

汇编只写出三条频谱线。题目要时域响应，还须把正负频率合为余弦。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-23/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-25/)
