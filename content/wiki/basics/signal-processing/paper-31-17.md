{
  "title": "从历史样点确定齐次模态",
  "description": "中南大学 2021 · 第六题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(2)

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

**本题各问**　[由二阶差分方程求传函](/wiki/basics/signal-processing/paper-31-16/)　·　**从历史样点确定齐次模态**　·　[半衰输入为何激起增长项](/wiki/basics/signal-processing/paper-31-18/)　·　[因果系统的极点是否在单位圆内](/wiki/basics/signal-processing/paper-31-19/)

## 解题过程

**本问**　从历史样点确定齐次模态

\[
y[k]-4y[k-1]+3y[k-2]=0
\]

历史

\[
y[-1]=1,y[-2]=2
\]

求零输入项。

**第 1 步**　历史值先用于算出首两拍。

\[
y[0]=4y[-1]-3y[-2]
\]

\[
y[1]=4y[0]-3y[-1]
\]

再用这两个值确定齐次解中常数项与 \(3^k\) 项的系数。

**第 2 步**　特征根为一与三，故 \(y=A+B3^k\)。

**第 3 步**　由负一拍得 \(A+B/3=1\)，负两拍得 \(A+B/9=2\)。

**第 4 步**　相减解出 \(B=-9/2\)。

**第 5 步**

\[
y_{zi}[k]=\frac52-\frac92\,3^k,\quad k\ge0
\]

## 作答

零拍为负二，直接递推四减六也是负二。初始状态恰好激起增长模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-16/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-18/)
