{
  "title": "一阶微分方程的频响",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 16 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 16 题（3 分）

一个稳定的线性时不变系统可由下式表征。填出频率响应和单位冲激响应。

\[
\frac{dy(t)}{dt}+ay(t)=x(t),\qquad a>0
\]

## 解题过程

**第 1 步**　两边取傅里叶变换，导数对应乘以 \(j\omega\)。

\[
(j\omega+a)Y(j\omega)=X(j\omega)
\]

**第 2 步**　两边除以输入频谱，得到第一空。

\[
H(j\omega)=\frac{1}{a+j\omega}
\]

**第 3 步**　验证反变换。由于 \(a>0\)，积分上限处的指数衰减到零。

\[
\int_0^\infty e^{-(a+j\omega)t}\,dt=\frac1{a+j\omega}
\]

所以响应只在非负时间出现。

## 作答

两空依次为

\[
H(j\omega)=\frac1{a+j\omega},\qquad h(t)=e^{-at}u(t)
\]

---

[← 上一题](/wiki/basics/signal-processing/paper-01-15/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-18/)
