{
  "title": "三反馈环的末端传递函数",
  "description": "天津大学 2021 · 第二题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题(1)

已知信号流图如图 5 所示，试求系统函数 \(H_1=Y_1/X\) 和 \(H_2=Y_2/X\)。

![题图](/images/signal819/diagrams/21-38.svg)

**本题各问**　**三反馈环的末端传递函数**　·　[取中间节点时局部闭环留在分子](/wiki/basics/signal-processing/paper-21-39/)

## 解题过程

**本问**　三反馈环的末端传递函数

前向增益依次为 \(H_1,H_2,H_3\)，第二段后为 \(Y_2\)，末端 \(Y_1\)。\(Y_2\) 经负 \(G_1\) 回输入，\(Y_1\) 经负 \(G_2\) 回第一段后、负 \(G_3\) 回第三段前。求 \(Y_1/X\)。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　列节点式 \(Y_1=H_3(Y_2-G_3Y_1)\)，

\[
Y_2=H_2[H_1(X-G_1Y_2)-G_2Y_1]
\]

**第 3 步**　消去 \(Y_2\)，令

\[
D=(1+H_1H_2G_1)(1+H_3G_3)+H_2H_3G_2
\]

## 作答

\[
Y_1/X=H_1H_2H_3/D.
\]

 两个互不接触的局部环路要保留乘积项。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-37/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-39/)
