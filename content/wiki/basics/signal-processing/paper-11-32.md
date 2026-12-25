{
  "title": "常量输入下的反馈误差信号",
  "description": "海南大学 2021 · 第八题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第3小题

某系统框图如题八图，状态变量选取如图中所示。

（1）列出其状态方程和输出方程。

（2）若输入为 \(f(t)\)，输出为 \(y_1(t)\)，求该系统对应的微分方程。

（3）若输入为 \(f(t)=2\)，求输出 \(y_2(t)\)。

![题图](/images/signal819/diagrams/11-30.svg)

**本题各问**　[含直通项的状态方程](/wiki/basics/signal-processing/paper-11-30/)　·　[负反馈传递函数还原微分方程](/wiki/basics/signal-processing/paper-11-31/)　·　**常量输入下的反馈误差信号**

## 解题过程

**本问**　常量输入下的反馈误差信号

前向通道 \((s+4)/[(s+1)(s+2)]\)，负反馈为 \(1/(s+3)\)。输入始终为 2，求入口误差信号 \(y_2\)。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　稳态时前向直流增益为 2，反馈增益为三分之一，故 \(y_2=2-2y_2/3\)。

**第 3 步**　闭环特征式 \(s^3+6s^2+12s+10\) 系数为正且 \(6\times12>10\)，稳定，初始扰动最终会衰减。

## 作答

恒定稳态下 \(y_2=1.2\)。若改成静止时接通 \(2u(t)\)，则初始误差为 2，1.2 仅是最终值。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-31/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)
