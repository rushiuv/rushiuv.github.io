{
  "title": "两拍反馈的实现图",
  "description": "武汉理工大学 2021 · 第九题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第九题(3)

已知某系统，输入信号分别为

\[
e_1(t)=2^k\varepsilon(k)
\]

、

\[
e_2(t)=\varepsilon(k)
\]

 时，得到的响应分别为

\[
r_1(t)=[\frac23(-1)^k-(-2)^k+\frac132^k]\varepsilon(k)
\]

\[
r_2(t)=[\frac12(-1)^k-\frac23(-2)^k+\frac16]\varepsilon(k)
\]

求（1）系统函数 \(H(z)\) 及其单位冲激响应 \(h(k)\)。

（2）写出系统的差分方程。

（3）画出系统框图。

（4）若输入激励

\[
e(k)=k(-2)^k\varepsilon(k)
\]

\(r(-1)=0\)，\(r(-2)=1/2\)，求对应零输入、零状态响应和全响应。

**本题各问**　[两次同初态实验反求系统函数](/wiki/basics/signal-processing/paper-22-27/)　·　[从差分实验得到单位样值响应](/wiki/basics/signal-processing/paper-22-27b/)　·　[从负实极点得到递推系数](/wiki/basics/signal-processing/paper-22-28/)　·　**两拍反馈的实现图**　·　[负下标初值求零输入项](/wiki/basics/signal-processing/paper-22-30/)　·　[加权指数与系统极点重合](/wiki/basics/signal-processing/paper-22-31/)　·　[叠加后首拍是否符合原方程](/wiki/basics/signal-processing/paper-22-32/)

## 解题过程

**本问**　两拍反馈的实现图

系统

\[
r[k]+3r[k-1]+2r[k-2]=e[k]
\]

画框图。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　先隔离当前值 \(r=e-3r[k-1]-2r[k-2]\)。

**第 3 步**　让加法器输出直接作为系统输出，同时串入两个一拍延迟。

**第 4 步**　第一和第二个延迟输出分别乘负三、负二回送原加法器。

![两拍反馈的实现图](/images/signal819/papers/paper-22-29.svg)

## 作答

零初态送入单位样值后，输出依次为一、负三、七。若误把反馈接到输入支路，就不会产生这个长尾。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-28/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-30/)
