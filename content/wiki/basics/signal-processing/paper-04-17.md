{
  "title": "升余弦脉冲能量",
  "description": "北京邮电大学 2021 · 第三题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题

升余弦脉冲定义为

\[
x(t)=\tfrac12[1+\cos(\omega t)][u(t+\tfrac\pi\omega)-u(t-\tfrac\pi\omega)]
\]

（1）画出 \(x(t)\) 的波形图。

（2）求该信号的能量。

（3）请画出信号

\[
y(t)=x(t)\delta(t-\frac\pi{2\omega})
\]

 的波形图。

**本题各问**　[升余弦脉冲的五个定位点](/wiki/basics/signal-processing/paper-04-16/)　·　**升余弦脉冲能量**　·　[冲激采样后的箭头权重](/wiki/basics/signal-processing/paper-04-18/)

## 解题过程

**本问**　升余弦脉冲能量

\(\omega>0\)，\(|t|\le\pi/\omega\) 时 \(x=(1+\cos\omega t)/2\)，窗外为零，求能量。

**第 1 步**　令 \(a=\pi/\omega\)，积分只在 \([-a,a]\) 上进行。余弦在区间内恰好完成一周，故其积分为零，平方的平均值为二分之一。

\[
\int_{-a}^a\cos^2(\omega t)dt=a
\]

把这一结果分别代入面积、能量或频谱的零频检验。

**第 2 步**　能量累加幅度平方。

**第 3 步**　展开后常数项为四分之一，余弦一次项整周期平均为零，平方项平均再贡献八分之一。

**第 4 步**　故窗内平均平方为八分之三。

**第 5 步**

\[
E=\frac{2\pi}{\omega}\cdot\frac38=\frac{3\pi}{4\omega}
\]

![升余弦脉冲能量](/images/signal819/papers/paper-04-17.svg)

## 作答

角频率翻倍时，峰值不变而脉冲宽度减半，能量也应减半。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-16/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-18/)
