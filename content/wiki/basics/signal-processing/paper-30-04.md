{
  "title": "平方后采样率增加多少",
  "description": "中国石油大学 2021 · 第一题第3小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第3小题

已知 \(f(t)\) 的频谱函数为

\[
F(j\omega)=\begin{cases}1,&|\omega|\le600\pi\ \mathrm{rad/s}\\0,&|\omega|>600\pi\ \mathrm{rad/s}\end{cases}
\]

则对 \(f^2(t)\) 进行均匀抽样，为使抽样后信号的频谱不产生混叠，最小抽样频率 \(f_{s,\min}\)（即，奈奎斯特频率）应为多少？

## 解题过程

信号的频谱在 \(|\omega|\le600\pi\) 为 1，外部为零。对 \(f^2(t)\) 均匀采样，求奈奎斯特频率。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　原信号最高频率为 \(600\pi/(2\pi)=300\) Hz。

**第 3 步**　时域平方在频域对应两个矩形谱卷积，支撑区间端点相加，得到顶点在零频、边缘在正负 600 Hz 的三角谱。

## 作答

\[
f_{s,\min}=2\times600=1200\ \mathrm{Hz}
\]

先按乘积扩大带宽，再按无混叠要求加倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-03/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-05/)
