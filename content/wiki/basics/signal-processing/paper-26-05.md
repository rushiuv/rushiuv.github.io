{
  "title": "带通系统对低频正弦的相移",
  "description": "西南交通大学 2021 · 第一题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第5小题

某因果系统频率响应

\[
H(j\omega)=\frac{j\omega}{6-\omega^2+5j\omega}
\]

则输入信号为 \(f(t)=10\cos t\) 时的系统响应为（　）。

**A.**

\[
\sqrt2\cos(t+\frac\pi4)
\]

**B.**

\[
\cos(t+\frac\pi4)
\]

**C.**

\[
\sqrt2\cos(t-\frac\pi4)
\]

**D.**

\[
\cos(t-\frac\pi4)
\]

## 解题过程

\[
H(j\omega)=j\omega/(6-\omega^2+5j\omega)
\]

输入 \(10\cos t\)，求稳态输出。

**第 1 步**　在输入角频率 1 处直接代入。

\[
H(j)=\frac j{5+5j}=\frac{1+j}{10}
\]

模为 \(\sqrt2/10\)，相位为正 45 度，即 \(\pi/4\)。输出幅度再乘输入幅度 10。

**第 2 步**　在 \(\omega=1\) 代入得

\[
H(j)=j/(5+5j)=(1+j)/10
\]

**第 3 步**　模为 \(\sqrt2/10\)，相位为正 45°。

**第 4 步**　系统对复指数的作用只改变幅度和初相。

## 作答

选 A，

\[
y(t)=\sqrt2\cos(t+\pi/4)
\]

分母相角 45° 要从分子的 90° 中减掉。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-04/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-06/)
