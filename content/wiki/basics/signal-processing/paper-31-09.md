{
  "title": "临界采样为何只剩一个冲激",
  "description": "中南大学 2021 · 第三题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(3)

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

**本题各问**　[周期冲激列的频谱](/wiki/basics/signal-processing/paper-31-07/)　·　[抽样函数的矩形谱](/wiki/basics/signal-processing/paper-31-07b/)　·　[抽样函数的奈奎斯特采样率](/wiki/basics/signal-processing/paper-31-08/)　·　**临界采样为何只剩一个冲激**

## 解题过程

**本问**　临界采样为何只剩一个冲激

用 \(T=1/200\) 秒的单位冲激列采样

\[
\mathrm{Sa}(200\pi t)
\]

求采样信号及其谱图。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　在第 \(n\) 个样点，信号为 \(\sin(n\pi)/(n\pi)\)。

**第 3 步**　除原点按极限取一外，其余点全为零。

**第 4 步**　冲激列乘信号时各冲激保留该处权重。

**第 5 步**

\[
y(t)=\delta(t),\qquad Y(\omega)=1
\]

![临界采样为何只剩一个冲激](/images/signal819/papers/paper-31-09.svg)

## 作答

全频轴画高度一的水平线。频域也可核对，各矩形恰好首尾相接，高度为 \(200/200\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-08/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-10/)
