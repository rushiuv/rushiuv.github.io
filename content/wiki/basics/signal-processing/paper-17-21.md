{
  "title": "矩形谱和三角谱共同延迟",
  "description": "南京大学 2021 · 第六题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第1小题

已知时域信号

\[
f(t)=\frac{2\sin100\pi t}{\pi(t-1)}+\frac{\sin^260\pi t}{60\pi^2(t-1)^2}
\]

（1）求信号 \(f(t)\) 的傅里叶变换 \(F(j\omega)\)，并画出 \(F(j\omega)\) 的幅频和相频频谱图。

（2）在满足奈奎斯特抽样定理条件下，对信号 \(f(t)\) 理想抽样，求允许的最大抽样时间间隔 \(T\)。

**本题各问**　**矩形谱和三角谱共同延迟**　·　[较弱的三角谱尾也限制采样率](/wiki/basics/signal-processing/paper-17-22/)

## 解题过程

**本问**　矩形谱和三角谱共同延迟

求

\[
\begin{aligned}&2\sin(100\pi t)/[\pi(t-1)]\\&\quad +\sin^2(60\pi t)/[60\pi^2(t-1)^2]\end{aligned}
\]

 的频谱，画幅相图。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　令 \(v=t-1\)，两正弦跨整数周期不变。

**第 3 步**　第一项是高 2、半宽 \(100\pi\) 的矩形谱。

**第 4 步**　第二项在时域平方，频域为两个半宽 \(60\pi\) 的矩形作卷积，归一化后高 1、半宽 \(120\pi\)。

![矩形谱和三角谱共同延迟](/images/signal819/papers/paper-17-21.svg)

## 作答

\[
F=e^{-j\omega}[2\mathbf1_{|\omega|<100\pi}+(1-|\omega|/(120\pi))_+]
\]

幅度从中心 3 降至 \(13/6\)，在 \(100\pi\) 附近跳至 \(1/6\)，再降到零。负侧镜像，相位在非零处为 \(-\omega\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-20/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-22/)
