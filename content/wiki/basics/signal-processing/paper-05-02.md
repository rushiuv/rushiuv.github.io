{
  "title": "一阶低通怎样改写余弦相位",
  "description": "电子科技大学 2021 · 第一题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第2小题

已知连续时间线性时不变系统的单位冲激响应为 \(h(t)=e^{-t}u(t)\)，当输入信号为

\[
x(t)=\cos(t+20^\circ)
\]

 时，该系统的零状态响应为（　）。

**A.**

\[
\frac1{\sqrt2}\cos(t-25^\circ)
\]

**B.**

\[
\frac1{\sqrt2}\cos(t+65^\circ)
\]

**C.** \(\frac12\cos t\)

**D.** \(\frac1{\sqrt2}\cos t\)

## 解题过程

系统冲激响应为 \(e^{-t}u(t)\)，全时输入为 \(\cos(t+20^\circ)\)，求零状态输出。

**第 1 步**　在输入的正频率处计算复增益。

\[
H(j)=\int_0^\infty e^{-(1+j)t}dt=\frac{1-j}{2}
\]

\[
|H(j)|=\frac1{\sqrt2},\quad\arg H(j)=-45^\circ
\]

输入初相为正 20 度，所以输出相位应为负 25 度。相位或幅度有一项不符就排除。

**第 2 步**　绝对可积的冲激响应允许逐频率计算。

**第 3 步**　积分得

\[
H(j\omega)=1/(1+j\omega)
\]

**第 4 步**　输入角频率为 1，此处模为 \(1/\sqrt2\)，相位为负 45°。

**第 5 步**　输入初相要与系统相位相加。

## 作答

选 A，

\[
y(t)=\cos(t-25^\circ)/\sqrt2
\]

若输入从零时刻才接通，还需计入暂态，本题未乘阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-01/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-03/)
