{
  "title": "抽样函数的奈奎斯特采样率",
  "description": "中南大学 2021 · 第三题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(2)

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

**本题各问**　[周期冲激列的频谱](/wiki/basics/signal-processing/paper-31-07/)　·　[抽样函数的矩形谱](/wiki/basics/signal-processing/paper-31-07b/)　·　**抽样函数的奈奎斯特采样率**　·　[临界采样为何只剩一个冲激](/wiki/basics/signal-processing/paper-31-09/)

## 解题过程

**本问**　抽样函数的奈奎斯特采样率

求

\[
\sin(200\pi t)/(200\pi t)
\]

 的最低无混叠采样率。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　对应矩形频谱半宽 \(200\pi\) rad/s。

**第 3 步**　换算成周频率为一百赫兹。

**第 4 步**　两个相邻频谱副本间隔至少等于矩形总宽。

**第 5 步**

\[
f_{s,\min}=2\frac{200\pi}{2\pi}=200\ \mathrm{Hz}
\]

## 作答

对应采样周期五毫秒。区别最高信号频率一百赫兹和采样率二百赫兹。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-07b/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-09/)
