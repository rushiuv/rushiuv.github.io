{
  "title": "负反馈后的阻尼振荡",
  "description": "西北工业大学 2020 · 第二题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第二题(1)

如图所示系统，已知 \(h_1(t)\) 由 \(f_1(t)=f_2(t)\) 决定，\(h_2(t)\) 由

\[
y_2(t)+y'_2(t)=f_2(t)
\]

 决定，

\[
h_3(t)=\int_{-\infty}^t\delta(\tau)d\tau
\]

（1）求 \(h(t)\)、\(H(s)\)。

（2）若 \(f(t)=10\cos t\)，求 \(y_s(t)\)。

![题图](/images/signal819/diagrams/25-12.svg)

**本题各问**　[积分器串接一阶系统后的闭环传函](/wiki/basics/signal-processing/paper-25-12/)　·　**负反馈后的阻尼振荡**　·　[单位角频率处的九十度相移](/wiki/basics/signal-processing/paper-25-13/)

## 解题过程

**本问**　负反馈后的阻尼振荡

前向传函 \(1/[s(s+1)]\) 配单位负反馈，求闭环冲激响应。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　闭环函数为 \(1/(s^2+s+1)\)。

**第 3 步**　将分母配成 \((s+1/2)^2+3/4\)，得到衰减率二分之一与振荡角频率 \(\sqrt3/2\)。

**第 4 步**　按正弦变换对，需要把分子补足为该角频率。

**第 5 步**

\[
h(t)=\frac2{\sqrt3}e^{-t/2}\sin(\sqrt3t/2)u(t)
\]

## 作答

零时刻值为零、右斜率为一。两极点均在左半平面，振荡随时间衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-12/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-13/)
