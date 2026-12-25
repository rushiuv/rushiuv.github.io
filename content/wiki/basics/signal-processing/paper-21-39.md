{
  "title": "取中间节点时局部闭环留在分子",
  "description": "天津大学 2021 · 第二题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题(2)

已知信号流图如图 5 所示，试求系统函数 \(H_1=Y_1/X\) 和 \(H_2=Y_2/X\)。

![题图](/images/signal819/diagrams/21-38.svg)

**本题各问**　[三反馈环的末端传递函数](/wiki/basics/signal-processing/paper-21-38/)　·　**取中间节点时局部闭环留在分子**

## 解题过程

**本问**　取中间节点时局部闭环留在分子

已知 \(Y_1=H_3(Y_2-G_3Y_1)\)、

\[
Y_2=H_2[H_1(X-G_1Y_2)-G_2Y_1]
\]

求 \(Y_2/X\)。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　末级先闭合成 \(K=H_3/(1+H_3G_3)\)。

**第 3 步**　代 \(Y_1=KY_2\)，得到

\[
Y_2(1+H_1H_2G_1+H_2G_2K)=H_1H_2X
\]

## 作答

\[
Y_2/X=\frac{H_1H_2}{1+H_1H_2G_1+H_2G_2K}.
\]

 令 \(G_2=0\)，中间输出应与末级无关。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-38/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-40/)
