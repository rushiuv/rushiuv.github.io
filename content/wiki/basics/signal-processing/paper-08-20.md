{
  "title": "两个负反馈支路共用输出的等效系统",
  "description": "广东工业大学 2021 · 第四题第2小题 · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第四题第2小题

如图所示离散时间系统，已知子系统的单位序列响应

\[
h_1(k)=2^k\varepsilon(k)
\]

\(h_2(k)=\delta(k)\)，

\[
h_3(k)=\varepsilon(k)
\]

求复合系统的单位序列响应。

![题图](/images/signal819/diagrams/08-20.svg)

## 解题过程

前向先经过 \(h_1[k]=2^ku[k]\) 再经过 \(h_2[k]=\delta[k]\)。总输出分别经两个 \(h_3[k]=u[k]\) 负反馈到两级入口。求总单位样值响应。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　记 \(q=z^{-1}\)，则

\[
H_1=1/(1-2q),H_2=1,H_3=1/(1-q)
\]

**第 3 步**　第二级为单位系统，故 \(Y=H_1(X-H_3Y)-H_3Y\)。

**第 4 步**　整理后

\[
\frac YX=\frac{1-q}{3-5q+2q^2}=\frac1{3-2q}
\]

## 作答

因果反变换得到 \(h[k]=(2/3)^ku[k]/3\)。分子分母中 \(1-q\) 相消，总输入输出响应衰减，不能凭此断言所有内部状态都稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-19/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)
