{
  "title": "抽样函数的中心为何不是零点",
  "description": "重庆邮电大学 2021 · 第16题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第16题(2)

信号 \(f(t)\) 的傅里叶变换为 \(F(j\omega)\)，

\[
F(j\omega)=|F(j\omega)|e^{j\theta(\omega)}
\]

已知

\[
|F(j\omega)|=\varepsilon(\omega+2)-\varepsilon(\omega-2)
\]

\[
\theta(\omega)=-\frac12\omega
\]

（1）求 \(f(t)\)。

（2）求当 \(f(t)=0\) 时 t 的取值。

**本题各问**　[矩形幅度与线性相位共同决定波形](/wiki/basics/signal-processing/paper-32-21/)　·　**抽样函数的中心为何不是零点**

## 解题过程

**本问**　抽样函数的中心为何不是零点

求

\[
f(t)=\sin[2(t-1/2)]/[\pi(t-1/2)]
\]

 的全部零点，中心按连续极限定义。

**第 1 步**　先记 \(v=t-1/2\)，分子零点满足 \(2v=m\pi\)。检查分母同时为零的情形。

\[
\lim_{v\to0}\frac{\sin(2v)}{\pi v}=\frac2\pi
\]

所以不能把中心当成零点。

**第 2 步**　分子为零需要正弦角等于整数倍圆周率。

**第 3 步**　但是同时检查分母可知，整数取零时分母也为零。

**第 4 步**　由正弦小量近似，中心极限为 \(2/\pi\)。

**第 5 步**

\[
t=\tfrac12+\tfrac{k\pi}2,\quad k\in\mathbb Z\setminus\{0\}
\]

![抽样函数的中心为何不是零点](/images/signal819/papers/paper-32-22.svg)

## 作答

离中心最近的两个零点间隔为 \(\pi\)。省略排除条件就会把全波形的最高点错算成零点。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-21/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-23/)
