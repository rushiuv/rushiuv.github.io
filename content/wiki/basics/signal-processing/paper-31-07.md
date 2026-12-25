{
  "title": "周期冲激列的频谱",
  "description": "中南大学 2021 · 第三题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(1)

若采用周期单位冲激序列

\[
\delta_T(t)=\sum_{n=-\infty}^{\infty}\delta(t-nT)
\]

 对信号

\[
f(t)=\mathrm{Sa}(200\pi t)=\frac{\sin(200\pi t)}{200\pi t}
\]

 进行采样。

（1）求 \(\delta_T(t)\) 和 \(f(t)\) 的频谱密度函数并画出相应的频谱图。

（2）求信号奈奎斯特采样频率 \(f_{\min}\)。

（3）当冲激序列 \(\delta_T(t)\) 的频率为信号的奈奎斯特采样率时，求取样信号

\[
y(t)=f(t)\cdot\delta_T(t)
\]

并画出 \(y(t)\) 的频谱图。

**本题各问**　**周期冲激列的频谱**　·　[抽样函数的矩形谱](/wiki/basics/signal-processing/paper-31-07b/)　·　[抽样函数的奈奎斯特采样率](/wiki/basics/signal-processing/paper-31-08/)　·　[临界采样为何只剩一个冲激](/wiki/basics/signal-processing/paper-31-09/)

## 解题过程

**本问**　周期冲激列的频谱

求

\[
\sum_{n\in\mathbb Z}\delta(t-nT)
\]

 的角频率谱并作图。

**第 1 步**　在原点左右各取半个周期，积分区间内只有一个冲激。第 \(k\) 个傅里叶级数系数为

\[
c_k=\frac1T\int_{-T/2}^{T/2}\delta(t)e^{-jk\omega_0t}\,dt=\frac1T
\]

转到角频率谱时还需乘每个复指数对应的 \(2\pi\)。

**第 2 步**　周期为 \(T\)，任取以原点为中心的一周期，仅有一根权重一的冲激，故每个傅里叶级数系数均为 \(1/T\)。

**第 3 步**　每个复指数对应面积 \(2\pi\)。

**第 4 步**　令 \(\Omega_s=2\pi/T\)，得到

\[
P(\omega)=\Omega_s\sum_k\delta(\omega-k\Omega_s)
\]

![周期冲激列的频谱](/images/signal819/papers/paper-31-07.svg)

## 作答

在每个 \(\Omega_s\) 的整数倍处画向上箭头，包括零频，权重均为 \(\Omega_s\)。横轴越密的时域抽样，频域复制间隔越大。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-06/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-07b/)
