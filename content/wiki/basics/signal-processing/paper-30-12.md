{
  "title": "不同宽度的抽样函数相乘",
  "description": "中国石油大学 2021 · 第二题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题

某采样系统的框图如下图所示。其中

\[
f_1(t)=\mathrm{Sa}(1000\pi t)
\]

\[
f_2(t)=\mathrm{Sa}(2000\pi t)
\]

\[
s(t)=\sum_{n=-\infty}^{+\infty}\delta(t-nT_s)
\]

符号 \(T_s\) 表示采样周期。信号间的关系为

\[
f(t)=f_1(t)\cdot f_2(t)
\]

\[
f_s(t)=f(t)\cdot s(t)
\]

计算为从 \(f_s(t)\) 中无失真恢复出 \(f(t)\) 所需的最低采样频率 \(f_{s,\min}\)。

![题图](/images/signal819/diagrams/30-12.svg)

## 解题过程

\[
\operatorname{Sa}(x)=\sin x/x
\]

将

\[
\operatorname{Sa}(1000\pi t)
\]

 和

\[
\operatorname{Sa}(2000\pi t)
\]

 相乘，再用周期 \(T_s\) 的单位冲激串采样。求无失真恢复乘积的最低采样频率。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　两个抽样函数的矩形谱正边缘各为 500、1000 Hz。

**第 3 步**　时域相乘对应频域卷积，两个不同宽度的矩形滑过时，重叠长度先增大、再持平、最后减小。

**第 4 步**　梯形谱外缘为 1500 Hz。

**第 5 步**　冲激串采样以 \(1/T_s\) 为间隔复制它。

## 作答

\[
f_{s,\min}=3000\ \mathrm{Hz}
\]

相邻副本刚好在零幅边缘接触。只取较宽矩形的带宽会漏掉和频。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-11/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-13/)
