{
  "title": "同一输出的两条负反馈",
  "description": "中南大学 2021 · 第七题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题(1)

已知某因果 LTI 离散系统的框图如下所示，系统的初始状态为 \(y(-1)=0\)，\(y(-2)=-0.5\)。求

（1）系统函数 \(H(z)\)。

（2）系统的单位样值响应 \(h(k)\)。

（3）系统的差分方程。

（4）若输入信号

\[
f(k)=\varepsilon(k)-\varepsilon(k-5)
\]

求系统的响应 \(y(k)\)。

![题图](/images/signal819/diagrams/31-20.svg)

**本题各问**　**同一输出的两条负反馈**　·　[负实极点产生交替序列](/wiki/basics/signal-processing/paper-31-21/)　·　[写出两拍反馈的差分式](/wiki/basics/signal-processing/paper-31-22/)　·　[五拍矩形与历史状态共同激励](/wiki/basics/signal-processing/paper-31-23/)

## 解题过程

**本问**　同一输出的两条负反馈

输出延迟一拍乘三、延迟两拍乘二，均从输入减去。求因果系统函数。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　按图加法器输出满足

\[
Y=F-3z^{-1}Y-2z^{-2}Y
\]

**第 3 步**　将回送量移到左侧并提取 \(Y\)。

**第 4 步**

\[
H=\frac1{1+3z^{-1}+2z^{-2}}=\frac{z^2}{(z+1)(z+2)}
\]

## 作答

因果域为 \(|z|>2\)，初始样值与传函无关。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-19/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-21/)
