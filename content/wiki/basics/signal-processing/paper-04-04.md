{
  "title": "衰减余弦的共轭极点",
  "description": "北京邮电大学 2021 · 第一题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第4小题

序列

\[
x(n)=0.8^n\cos(\frac\pi4n)u(n)
\]

 的 \(z\) 变换为＿＿。

## 解题过程

求

\[
0.8^n\cos(\pi n/4)u[n]
\]

 的 Z 变换。

**第 1 步**　令

\[
a_\pm=0.8e^{\pm j\pi/4}
\]

由欧拉公式先把余弦拆成两个复指数。

\[
x[n]=\tfrac12(a_+^n+a_-^n)u[n]
\]

分别取变换后，公共分母的交叉项系数是两根之和，二次项系数是两根之积。

**第 2 步**　将余弦拆成转向相反的两个复指数，各占一半。

**第 3 步**　令 \(a=0.8e^{j\pi/4}\)，两支的等比公比分别为 \(az^{-1}\) 与 \(a^*z^{-1}\)。

**第 4 步**　相加通分得

\[
X(z)=\frac{1-0.4\sqrt2 z^{-1}}{1-0.8\sqrt2 z^{-1}+0.64z^{-2}}
\]

## 作答

两支都从零开始，故 \(|z|>0.8\)。令 \(z\) 趋于无穷，结果为一，与首样点相同。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-03/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-05/)
