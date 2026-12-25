{
  "title": "谐波正交与平均功率",
  "description": "南昌大学 2021 · 第14题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第14题(2)

已知

\[
f(t)=3\cos t+\sin(5t+\tfrac\pi6)-2\cos(8t-\tfrac23\pi)
\]

（1）画出单边幅度谱图、相位谱图。（2）计算功率。

**本题各问**　[画单边幅度谱](/wiki/basics/signal-processing/paper-16-15/)　·　[画以余弦为参考的单边相位谱](/wiki/basics/signal-processing/paper-16-15b/)　·　**谐波正交与平均功率**

## 解题过程

**本问**　谐波正交与平均功率

求

\[
3\cos t+\sin(5t+\pi/6)-2\cos(8t-2\pi/3)
\]

 的平均功率。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　三个角频率都是一的整数倍。

**第 3 步**　在公共周期 \(2\pi\) 上，任意两项的乘积积分为零，每项自身平方的平均值为振幅平方的一半。

**第 4 步**

\[
P=(3^2+1^2+2^2)/2=7
\]

## 作答

首项三倍余弦依然是交流分量，贡献 \(9/2\)，不能按直流常数算九。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-15b/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-17/)
