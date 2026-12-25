{
  "title": "阶跃卷积与抽样的区别",
  "description": "国防科技大学 2021 · 第一题第13小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第13小题

下列等式成立的是（　）。

**A.**

\[
\frac d{dt}[x_1(t)*x_2(t)]=\frac d{dt}[x_1(t)]*\frac d{dt}[x_2(t)]
\]

**B.**

\[
x(t)*u(t)=\int_{-\infty}^t x(\tau)d\tau
\]

**C.**

\[
x(t)*\delta(t-t_0)=x(t_0)\delta(t-t_0)
\]

**D.**

\[
x(t-t_0)*x(t+t_0)=x(t)
\]

## 解题过程

在卷积求导、与阶跃卷积、与延迟冲激卷积和两路反向时移后卷积中，判断哪条常用关系成立。

**第 1 步**　分别写出两种核的作用。

\[
\begin{aligned}&x*u=\int_{-\infty}^t x(\tau)d\tau,\\&\quad x*\delta(t-t_0)=x(t-t_0)\end{aligned}
\]

前者累积，后者移位。若两因子分别延迟和超前同一时长，净延迟为零。

**第 2 步**　阶跃 \(u(t-\tau)\) 要求 \(\tau\le t\)，于是有

\[
x*u=\int_{-\infty}^t x(\tau)d\tau
\]

卷积一次求导只需对其中一路求导。

**第 3 步**　与延迟冲激卷积得到 \(x(t-t_0)\)，而点乘才是抽样。

## 作答

选 B。两路相反时移相互抵消后得到 \(x*x\)，通常不会还原为 \(x\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-12/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-14/)
