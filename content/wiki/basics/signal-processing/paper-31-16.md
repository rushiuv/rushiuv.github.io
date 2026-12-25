{
  "title": "由二阶差分方程求传函",
  "description": "中南大学 2021 · 第六题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(1)

已知某因果 LTI 离散时间系统的差分方程为

\[
\begin{aligned}&y(k)-4y(k-1)+3y(k-2)\\&\quad =f(k)-2f(k-1)\end{aligned}
\]

输入

\[
f(k)=(\frac12)^k\cdot\varepsilon(k)
\]

 且初始条件为 \(y(-1)=1\)，\(y(-2)=2\)。求

（1）该系统的系统函数 \(H(z)\)。

（2）系统的零输入响应 \(y_{zi}(k)\)。

（3）系统的零状态响应 \(y_{zs}(k)\)。

（4）判断该系统是否稳定，并给出理由。

**本题各问**　**由二阶差分方程求传函**　·　[从历史样点确定齐次模态](/wiki/basics/signal-processing/paper-31-17/)　·　[半衰输入为何激起增长项](/wiki/basics/signal-processing/paper-31-18/)　·　[因果系统的极点是否在单位圆内](/wiki/basics/signal-processing/paper-31-19/)

## 解题过程

**本问**　由二阶差分方程求传函

因果

\[
\begin{aligned}&y[k]-4y[k-1]+3y[k-2]\\&\quad =f[k]-2f[k-1]\end{aligned}
\]

求系统函数。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　只取零初态下的响应比，令 \(q=z^{-1}\)，得到

\[
H=(1-2q)/[(1-q)(1-3q)]
\]

**第 3 步**　化为正幂得

\[
H(z)=\frac{z(z-2)}{(z-1)(z-3)},\qquad |z|>3
\]

## 作答

非零初值是附加输出来源，不能混进系统函数。两个非零极点都没有被消去。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-15/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-17/)
