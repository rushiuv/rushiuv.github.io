{
  "title": "平方抽样函数的奈奎斯特率",
  "description": "清华大学 2022 · 第一题第12小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第12小题

\[
\mathrm{Sa}(100t)+\mathrm{Sa}^2(60t)
\]

 的奈奎斯特频率为＿＿ Hz。

## 解题过程

求

\[
\mathrm{Sa}(100t)+\mathrm{Sa}^2(60t)
\]

 的奈奎斯特频率，

\[
\mathrm{Sa}(v)=\sin v/v
\]

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　第一项截止角频率为一百，第二项频谱经自卷积展宽至一百二十，叠加后取较大者。

**第 3 步**　最高赫兹频率为 \(120/(2\pi)\)。

## 作答

题册所指临界采样率为 \(120/\pi\) Hz。若使用“奈奎斯特频率等于采样率一半”的术语，对应 \(60/\pi\) Hz。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-11/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-13/)
