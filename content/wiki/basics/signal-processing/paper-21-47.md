{
  "title": "专硕卷的乘积采样间隔",
  "description": "天津大学 2021 · 第六题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(1)

（专硕）系统如图，

\[
f_1(t)=\mathrm{Sa}(1000\pi t)
\]

\[
f_2(t)=\mathrm{Sa}(2000\pi t)
\]

\[
P(t)=\sum_{n=-\infty}^{+\infty}\delta(t-nT)
\]

且

\[
f(t)=f_1(t)\times f_2(t)
\]

\[
f_s(t)=f(t)\times P(t)
\]

（1）从 \(f_s(t)\) 无失真恢复 \(f(t)\)，求最大抽样间隔 \(T_{\max}\)。

（2）当 \(T=T_{\max}\) 时，画出 \(f_s(t)\) 的幅度谱 \(|F_s(\omega)|\)。

![题图](/images/signal819/diagrams/21-47.svg)

**本题各问**　**专硕卷的乘积采样间隔**　·　[专硕卷的临界采样梯形谱](/wiki/basics/signal-processing/paper-21-48/)

## 解题过程

**本问**　专硕卷的乘积采样间隔

\[
\mathrm{Sa}(1000\pi t)
\]

 与

\[
\mathrm{Sa}(2000\pi t)
\]

 相乘后抽样，求最大无失真采样间隔。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　两个矩形频谱的半宽分别为 \(1000\pi,2000\pi\)，相乘后频域卷积，半宽相加为 \(3000\pi\)，即 1500 Hz。

**第 3 步**　采样率至少每秒三千次。

## 作答

\[
T_{\max}=1/3000\ \mathrm s.
\]

 这是乘积的临界值，只取较高原带宽会低估。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-46/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-48/)
