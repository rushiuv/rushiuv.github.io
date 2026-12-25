{
  "title": "含一次时间因子的拉氏变换",
  "description": "长安大学 2021 · 第一题第9小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第9小题

信号

\[
f(t)=(1-t)e^{-2t}\varepsilon(t)
\]

 的拉普拉斯变换 \(F(s)\) 等于（　）。

**A.** \(\frac1{(s+2)^2}\)

**B.**

\[
\frac s{(s+2)^2}
\]

**C.**

\[
\frac{s^2}{(s+2)^2}
\]

**D.**

\[
\frac{s+1}{(s+2)^2}
\]

## 解题过程

求 \((1-t)e^{-2t}u(t)\) 的拉氏变换。

**第 1 步**　利用乘时间对应变换域负微分。

\[
\mathcal L\{te^{-2t}u(t)\}=-\frac d{ds}\frac1{s+2}=\frac1{(s+2)^2}
\]

从第一项中减去这个结果，通分后分子为 \(s+1\)。

**第 2 步**　第一项给 \(1/(s+2)\)。

**第 3 步**　乘 \(t\) 对应像函数取负导数，因此需从第一项中减去 \(1/(s+2)^2\)。

## 作答

选 D，

\[
F=\frac{s+1}{(s+2)^2},\quad\Re s>-2.
\]

 零时刻右极限为一，可由高频初值检验。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-08/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-10/)
