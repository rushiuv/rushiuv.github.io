{
  "title": "负反馈闭环表达式",
  "description": "福州大学 2021 · 第七题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第1小题

系统框图如图所示，\(K\) 为常数。求解（1）系统函数。（2）\(K\) 取何值时系统稳定。（3）系统临界稳定状态下的冲激响应 \(h(t)\)。

![题图](/images/signal819/diagrams/07-19.svg)

**本题各问**　**负反馈闭环表达式**　·　[反馈增益的稳定区间](/wiki/basics/signal-processing/paper-07-20/)　·　[临界稳定的非衰减项](/wiki/basics/signal-processing/paper-07-21/)

## 解题过程

**本问**　负反馈闭环表达式

前向 \(G(s)=1/[(s+3)(s-2)]\)，输出经常数 \(K\) 负反馈，求闭环函数。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　加法器把反馈从输入扣除，所以输出满足 \(Y=G(X-KY)\)。

**第 3 步**　把所有输出项移到左边，闭环增益为 \(G/(1+KG)\)。

**第 4 步**

\[
H(s)=\frac1{s^2+s+K-6}
\]

## 作答

令 \(K=0\) 应还原前向通路。负反馈在分母中对应加号。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-18/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-20/)
