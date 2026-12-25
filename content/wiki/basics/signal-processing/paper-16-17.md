{
  "title": "已知闭环增益反求反馈支路",
  "description": "南昌大学 2021 · 第15题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第15题(1)

系统如图所示，已知

\[
H(s)=\frac{Y(s)}{E(s)}=2
\]

\(H_1(s)=\frac1{s+3}\)。

（1）求子系统 \(H_2(s)\)。（2）使 \(H_2(s)\) 稳定，求 \(k\) 的范围。

![题图](/images/signal819/diagrams/16-17.svg)

**本题各问**　**已知闭环增益反求反馈支路**　·　[总传函恒定是否保证子系统稳定](/wiki/basics/signal-processing/paper-16-18/)

## 解题过程

**本问**　已知闭环增益反求反馈支路

正反馈框图首节点 \(X=E+H_2Y\)，末节点 \(Y=X-kH_1X\)，\(H_1=1/(s+3)\)，要求 \(Y/E=2\)。求 \(H_2\)。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　前向增益 \(G=1-k/(s+3)\)。

**第 3 步**　从 \(X=Y/G\) 减去输入 \(E=Y/2\)，剩下的正是反馈支路输出。

**第 4 步**

\[
H_2=\frac1G-\frac12=\frac{s+3+k}{2(s+3-k)}
\]

## 作答

取 \(k=0\) 时 \(H_2=1/2\)，单位前向配半增益正反馈恰好得到二。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-16/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-18/)
