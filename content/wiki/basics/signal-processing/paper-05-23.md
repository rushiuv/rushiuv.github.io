{
  "title": "周期冲激列的每条谐波为何等高",
  "description": "电子科技大学 2021 · 第八题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第八题第1小题

连续时间线性时不变系统的单位冲激响应为

\[
h(t)=\frac{4\pi t\cos4\pi t-\sin4\pi t}{\pi t^2}
\]

系统输入信号

\[
x(t)=\sum_{n=-\infty}^\infty\delta(t-\frac23n)
\]

（1）求 \(x(t)\) 的傅里叶级数表达式。

（2）计算系统的频率响应 \(H(j\omega)\)。

（3）求系统的零状态响应 \(y_{zs}(t)\)。

**本题各问**　**周期冲激列的每条谐波为何等高**　·　[识别低通核的导数](/wiki/basics/signal-processing/paper-05-24/)　·　[带限微分器输出只剩哪个谐波](/wiki/basics/signal-processing/paper-05-25/)

## 解题过程

**本问**　周期冲激列的每条谐波为何等高

单位面积冲激以 \(2/3\) 秒为周期，在零时刻有一根。求指数傅里叶级数。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　基本角频率是 \(2\pi/(2/3)=3\pi\)。

**第 3 步**　取以零为中心的一周期，只有一根冲激。

**第 4 步**　每阶复指数在原点都为 1，被抽样后再除以周期，所以系数都是 \(3/2\)。

## 作答

\[
x(t)=\frac32\sum_{k=-\infty}^{\infty}e^{j3\pi kt}
\]

等式按广义函数理解。直流系数正好是单位时间内的平均冲激面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-22/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-24/)
