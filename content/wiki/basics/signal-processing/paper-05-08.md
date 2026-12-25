{
  "title": "零输入能否排除线性",
  "description": "电子科技大学 2021 · 第一题第8小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第8小题

系统输入 \(x(t)\)（或 \(x(n)\)）与输出 \(y(t)\)（或 \(y(n)\)）满足下列关系，不是线性时不变系统的是（　）。

**A.**

\[
y(t)=\int_{-\infty}^t x(\tau)d\tau
\]

**B.** \(y(n)=x(n)-x(n-1)\)

**C.** \(y(t)=2t\cdot x(t)-2\)

**D.**

\[
\begin{aligned}&y(n)-2y(n-1)-3y(n-2)\\&\quad =x(n)+x(n+1)\end{aligned}
\]

## 解题过程

比较从负无穷起积分、一阶差分、\(y(t)=2t x(t)-2\) 和常系数零状态差分方程，找出不属于线性时不变的系统。

**第 1 步**　先检查线性系统必须满足的零输入检验。

\[
T[0](t)=2t\cdot0-2=-2\ne0
\]

一个反例已经足以否定线性。再对照其余选项是否只含固定移位、线性积分或常系数线性运算。

**第 2 步**　先令输入为零，第三式仍输出 −2，违反齐次性。

**第 3 步**　即便删掉常数，先平移输入会产生 \(2t x(t-a)\)，先求输出再平移会出现 \(2(t-a)x(t-a)\)，二者通常不同。

## 作答

选 C。其他系统在输入输出存在且零状态约定下都可按叠加与平移检验。差分方程含超前输入会影响因果性，但不自动破坏时不变性。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-07/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-09/)
