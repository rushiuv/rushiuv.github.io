{
  "title": "从零时刻接通交替序列的暂态",
  "description": "北京航空航天大学 2021 · 第七题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第3小题

已知某因果线性时不变系统的差分方程为

\[
\begin{aligned}y(n)&+0.3y(n-1)-0.1y(n-2)\\&=x(n)-x(n-1)\end{aligned}
\]

试求下列各问。

① 求系统函数 \(H(z)\) 和单位样值响应 \(h(n)\)。

② 以最少的延时器画出系统框图。

③ 若激励 \(x_1(n)=(-1)^nu(n)\)，求系统响应 \(y_1(n)\)（设系统为零起始状态）。

④ 若激励 \(x_2(n)=(-1)^n\)，求系统响应 \(y_2(n)\)。

**本题各问**　[由差分方程找极点与收敛域](/wiki/basics/signal-processing/paper-02-26/)　·　[两个实极点怎样组合成单位样值响应](/wiki/basics/signal-processing/paper-02-27/)　·　[用两级共享延时实现二阶滤波器](/wiki/basics/signal-processing/paper-02-28/)　·　**从零时刻接通交替序列的暂态**　·　[一直存在的交替序列为何没有接通暂态](/wiki/basics/signal-processing/paper-02-30/)

## 解题过程

**本问**　从零时刻接通交替序列的暂态

零初始因果系统

\[
H(z)=\frac{1-z^{-1}}{(1+0.5z^{-1})(1-0.2z^{-1})}
\]

输入 \((-1)^nu[n]\)，求输出。

**第 1 步**　把差分方程化成单位延迟的多项式。

\[
\begin{aligned}&1+0.3z^{-1}-0.1z^{-2}\\&\quad =(1+0.5z^{-1})(1-0.2z^{-1})\end{aligned}
\]

两根是负二分之一和正五分之一。输入若从零拍开始，除这两项以外还要保留输入带来的极点。

**第 2 步**　输入由零时刻开始，几何级数给出 \(X(z)=1/(1+z^{-1})\)。

**第 3 步**　乘以系统函数后有三个极点 −0.5、0.2、−1。

**第 4 步**　对每个极点，乘去相应分母再代入该点，依次得系数 \(-15/7,-4/21,10/3\)。

**第 5 步**　收敛域在单位圆外，三项均取右边序列。

## 作答

\[
\small y[n]=\left[-\tfrac{15}7(-0.5)^n-\tfrac4{21}(0.2)^n+\tfrac{10}3(-1)^n\right]u[n]
\]

第一拍三项相加为 1。前两项会衰减，保留它们才满足接通瞬间的初值。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-28/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-30/)
