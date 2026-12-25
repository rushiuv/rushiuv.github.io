{
  "title": "整数谱线调制后如何重合",
  "description": "中国石油大学 2021 · 第五题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题

如下图所示系统，已知

\[
f(t)=\sum_{n=-\infty}^\infty e^{jnt}
\]

\(s(t)=2\cos t\)，频率响应为

\[
H(j\omega)=\begin{cases}e^{-j\frac\pi3\omega},&|\omega|<1.5\ \mathrm{rad/s}\\0,&|\omega|>1.5\ \mathrm{rad/s}\end{cases}
\]

计算该系统的零状态响应 \(y_{zs}(t)\)。

![题图](/images/signal819/diagrams/30-19.svg)

## 解题过程

把

\[
\sum_{n=-\infty}^\infty e^{jnt}
\]

 乘 \(2\cos t\)，再经通带 \(|\omega|<1.5\) 内增益为 \(e^{-j\pi\omega/3}\)、带外为零的系统，求零状态输出。

**第 1 步**　乘数为 \(e^{jt}+e^{-jt}\)。原来的第 \(n\) 条谱线各移到 \(n+1\) 和 \(n-1\)。对任意整数 \(k\)，都有来自 \(k-1\) 和 \(k+1\) 的两份贡献，滤波前应先相加。

**第 2 步**　在广义函数意义下，乘 \(e^{jt}+e^{-jt}\) 使整数谱线各向左右搬一格。

**第 3 步**　两列仍覆盖所有整数，每个频率的复系数变为 2。

**第 4 步**　通带只留负一、零、正一，线性相位相当于延迟 \(\pi/3\)。

## 作答

\[
\begin{aligned}&y=2+2e^{j(t-\pi/3)}+2e^{-j(t-\pi/3)}\\&\quad =2+4\cos(t-\pi/3)\end{aligned}
\]

正负一的谱线仍随时间振荡，不能只保留相移角。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-18/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-20/)
