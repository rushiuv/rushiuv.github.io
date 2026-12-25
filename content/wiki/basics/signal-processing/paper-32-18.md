{
  "title": "从极零图搭出直接型结构",
  "description": "重庆邮电大学 2021 · 第14题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第14题

某离散 LTI 因果系统的零极图如题 14 图所示，\(h(k)\) 是该系统的单位脉冲响应，已知 \(h(1)=2\)，画出系统 z 域直接形式的信号流图。

![题图](/images/signal819/diagrams/32-18.svg)

## 解题过程

因果系统有零点 \(-1\) 和极点 \(-1/2\pm j\sqrt2/2\)，且 \(h[1]=2\)。求直接型信号流图。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　共轭极点给出分母 \(z^2+z+3/4\)。

**第 3 步**　分子为 \(K(z+1)\)，最高次差一拍，故 \(h[1]=K\)。

**第 4 步**　按延迟写成

\[
H=\frac{2z^{-1}+2z^{-2}}{1+z^{-1}+0.75z^{-2}}
\]

两级延迟共用同一内部变量，反馈在输入端相加。

**第 5 步**

\[
v[n]=x[n]-v[n-1]-0.75v[n-2]
\]

![从极零图搭出直接型结构](/images/signal819/papers/paper-32-18.svg)

## 作答

输出为 \(2v[n-1]+2v[n-2]\)。冲激输入的首拍为零，第二拍为 2，既验证延迟又验证增益。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-17/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-19/)
