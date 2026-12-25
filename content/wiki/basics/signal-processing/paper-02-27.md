{
  "title": "两个实极点怎样组合成单位样值响应",
  "description": "北京航空航天大学 2021 · 第七题第1小题(b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第1小题(b)

已知某因果线性时不变系统的差分方程为

\[
\begin{aligned}y(n)&+0.3y(n-1)-0.1y(n-2)\\&=x(n)-x(n-1)\end{aligned}
\]

试求下列各问。

① 求系统函数 \(H(z)\) 和单位样值响应 \(h(n)\)。

② 以最少的延时器画出系统框图。

③ 若激励 \(x_1(n)=(-1)^nu(n)\)，求系统响应 \(y_1(n)\)（设系统为零起始状态）。

④ 若激励 \(x_2(n)=(-1)^n\)，求系统响应 \(y_2(n)\)。

**本题各问**　[由差分方程找极点与收敛域](/wiki/basics/signal-processing/paper-02-26/)　·　**两个实极点怎样组合成单位样值响应**　·　[用两级共享延时实现二阶滤波器](/wiki/basics/signal-processing/paper-02-28/)　·　[从零时刻接通交替序列的暂态](/wiki/basics/signal-processing/paper-02-29/)　·　[一直存在的交替序列为何没有接通暂态](/wiki/basics/signal-processing/paper-02-30/)

## 解题过程

**本问**　两个实极点怎样组合成单位样值响应

因果系统的系统函数为

\[
H(z)=\frac{1-z^{-1}}{(1+0.5z^{-1})(1-0.2z^{-1})}
\]

求单位样值响应。

**第 1 步**　把差分方程化成单位延迟的多项式。

\[
\begin{aligned}&1+0.3z^{-1}-0.1z^{-2}\\&\quad =(1+0.5z^{-1})(1-0.2z^{-1})\end{aligned}
\]

两根是负二分之一和正五分之一。输入若从零拍开始，除这两项以外还要保留输入带来的极点。

**第 2 步**　令两项分子为 \(A,B\)，分别对应极点 −0.5 和 0.2。

**第 3 步**　通分后比较常数项与一次项得 \(A+B=1\)、\(-0.2A+0.5B=-1\)。

**第 4 步**　解得

\[
A=15/7,B=-8/7
\]

**第 5 步**　因果性使两个几何序列都从零时刻开始。

## 作答

\[
h[n]=\left[\tfrac{15}7(-0.5)^n-\tfrac87(0.2)^n\right]u[n]
\]

检查 \(h[0]=1\)，再代入下一拍得 \(h[1]=-1.3\)，符合单位脉冲激励下的原递推。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-26/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-28/)
