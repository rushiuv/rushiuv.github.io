{
  "title": "四倍展宽波形的采样间隔",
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

**本题各问**　[时间拉长四倍的采样率](/wiki/basics/signal-processing/paper-22-06/)　·　**四倍展宽波形的采样间隔**　·　[时间拉长两倍的采样率](/wiki/basics/signal-processing/paper-22-07/)　·　[两倍展宽波形的采样间隔](/wiki/basics/signal-processing/paper-22-07b/)

## 解题过程

**本问**　四倍展宽波形的采样间隔

\(f\) 的最高频率为一百赫兹，求 \(f(t/4)\) 的奈奎斯特采样间隔。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　放慢四倍使频带上限降为二十五赫兹，最低采样率为每秒五十次。

**第 3 步**　理论最大间隔是它的倒数。

**第 4 步**

\[
T_N=1/50\ \mathrm{s}=20\ \mathrm{ms}
\]

## 作答

二十毫秒内，最高频率分量正好走完半周。实际采样通常选择更短的间隔。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-06/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-07/)
