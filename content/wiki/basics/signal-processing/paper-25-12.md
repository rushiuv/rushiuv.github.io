{
  "title": "积分器串接一阶系统后的闭环传函",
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

**本题各问**　**积分器串接一阶系统后的闭环传函**　·　[负反馈后的阻尼振荡](/wiki/basics/signal-processing/paper-25-12b/)　·　[单位角频率处的九十度相移](/wiki/basics/signal-processing/paper-25-13/)

## 解题过程

**本问**　积分器串接一阶系统后的闭环传函

前向由直通、满足 \(y_2'+y_2=f_2\) 的子系统及冲激响应 \(u(t)\) 的积分器串联，单位负反馈。求闭环函数。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　前向传函为 \(G=1/[s(s+1)]\)。

**第 3 步**　输入经减法器后是 \(F-Y\)，因此 \(Y=G(F-Y)\)，移项得

\[
H=\frac{G}{1+G}=\frac1{s^2+s+1}
\]

## 作答

闭环直流增益一。前向积分器的原点极点已被反馈移走，不能直接把前向分母当成闭环分母。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-11/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-12b/)
