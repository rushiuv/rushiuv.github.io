{
  "title": "单位角频率处的九十度相移",
  "description": "西北工业大学 2020 · 第二题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第二题(2)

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

**本题各问**　[积分器串接一阶系统后的闭环传函](/wiki/basics/signal-processing/paper-25-12/)　·　[负反馈后的阻尼振荡](/wiki/basics/signal-processing/paper-25-12b/)　·　**单位角频率处的九十度相移**

## 解题过程

**本问**　单位角频率处的九十度相移

单位负反馈系统的前向传函为 \(1/[s(s+1)]\)，输入 \(10\cos t\)，求稳态输出。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　闭环分母为 \(s^2+s+1\)。

**第 3 步**　代入 \(s=j\) 时二次项恰与常数抵消，只余 \(j\)，故复增益为 \(-j\)，模为一。

**第 4 步**

\[
y_s(t)=10\cos(t-\pi/2)=10\sin t
\]

## 作答

两极点实部均为负，启动项会自行衰减，稳态只剩同频余弦的相移版本。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-12b/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-14/)
