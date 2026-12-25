{
  "title": "隔两拍负反馈的单位序列响应",
  "description": "西安理工大学 2020 · 第5题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第5题

求如图 3 所示系统的单位序列响应。

![题图](/images/signal819/diagrams/23-09.svg)

## 解题过程

输出从加法器直接取出，经过两拍延迟再乘 4 负反馈到入口。求零状态单位序列响应。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　递推

\[
h[k]=\delta[k]-4h[k-2]
\]

首项为 1，下一项为零。

**第 3 步**　奇数拍永远为零，偶数拍每次乘 −4。

**第 4 步**　用余弦的零点和符号交替可以合并两组。

## 作答

\[
h[k]=2^k\cos(\pi k/2)u[k]
\]

头五项为 1、0、−4、0、16。虽然有负反馈，幅度仍随拍数增长。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-08/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-10/)
