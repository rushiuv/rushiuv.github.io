{
  "title": "时间拉长四倍的采样率",
  "description": "武汉理工大学 2021 · 第一题第6小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第6小题(1)

已知 \(f(t)\) 的最高频率为 100 Hz，则 \(f(t/4)\)、\(f(t/2)\) 的奈奎斯特频率和采样间隔分别为＿＿、＿＿。

**本题各问**　**时间拉长四倍的采样率**　·　[四倍展宽波形的采样间隔](/wiki/basics/signal-processing/paper-22-06b/)　·　[时间拉长两倍的采样率](/wiki/basics/signal-processing/paper-22-07/)　·　[两倍展宽波形的采样间隔](/wiki/basics/signal-processing/paper-22-07b/)

## 解题过程

**本问**　时间拉长四倍的采样率

\(f\) 最高频率一百赫兹，求 \(f(t/4)\) 的奈奎斯特采样率。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　所有振荡完成一周的用时增至原来四倍，最高频率随之降为二十五赫兹。

**第 3 步**　对实基带信号，相邻频谱副本间隔至少等于正负频率总宽。

**第 4 步**

\[
f_{s,\min}=2(100/4)=50\ \mathrm{Hz}
\]

## 作答

这里以奈奎斯特采样率表述，区别于最高信号频率二十五赫兹。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-05/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-06b/)
