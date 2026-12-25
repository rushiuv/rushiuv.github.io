{
  "title": "并联递归支路的等效传递函数",
  "description": "南昌大学 2021 · 第13题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第13题(1)

系统如图所示。（1）求 \(H(z)\)。（2）描述其差分方程。

![题图](/images/signal819/diagrams/16-13.svg)

**本题各问**　**并联递归支路的等效传递函数**　·　[将并联递归改写成单一递推](/wiki/basics/signal-processing/paper-16-14/)

## 解题过程

**本问**　并联递归支路的等效传递函数

输入并联送入两个单位延时正反馈支路，反馈系数一和四分之一。输出为上路乘二减下路，求 \(H\)。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　设 \(q=z^{-1}\)。

**第 3 步**　上路每次回送不衰减，支路传函为 \(1/(1-q)\)，下路为 \(1/(1-q/4)\)。

**第 4 步**　按末端符号合并。

**第 5 步**

\[
H=\frac2{1-q}-\frac1{1-q/4}=\frac{1+q/2}{1-5q/4+q^2/4}
\]

## 作答

两路的首拍直通增益相减得一，与 \(q=0\) 时的传函一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-12/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-14/)
