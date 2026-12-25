{
  "title": "由差分方程找极点与收敛域",
  "description": "北京航空航天大学 2021 · 第七题第1小题(a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第1小题(a)

已知某因果线性时不变系统的差分方程为

\[
\begin{aligned}y(n)&+0.3y(n-1)-0.1y(n-2)\\&=x(n)-x(n-1)\end{aligned}
\]

试求下列各问。

① 求系统函数 \(H(z)\) 和单位样值响应 \(h(n)\)。

② 以最少的延时器画出系统框图。

③ 若激励 \(x_1(n)=(-1)^nu(n)\)，求系统响应 \(y_1(n)\)（设系统为零起始状态）。

④ 若激励 \(x_2(n)=(-1)^n\)，求系统响应 \(y_2(n)\)。

**本题各问**　**由差分方程找极点与收敛域**　·　[两个实极点怎样组合成单位样值响应](/wiki/basics/signal-processing/paper-02-27/)　·　[用两级共享延时实现二阶滤波器](/wiki/basics/signal-processing/paper-02-28/)　·　[从零时刻接通交替序列的暂态](/wiki/basics/signal-processing/paper-02-29/)　·　[一直存在的交替序列为何没有接通暂态](/wiki/basics/signal-processing/paper-02-30/)

## 解题过程

**本问**　由差分方程找极点与收敛域

因果线性时不变系统满足

\[
\begin{aligned}&y[n]+0.3y[n-1]-0.1y[n-2]\\&\quad =x[n]-x[n-1]\end{aligned}
\]

求系统函数。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　对零状态响应作 Z 变换，延迟一个样本对应乘 \(z^{-1}\)。

**第 3 步**　把输出项合并后除以输入，得

\[
H(z)=\frac{1-z^{-1}}{(1+0.5z^{-1})(1-0.2z^{-1})}
\]

极点分别为 −0.5、0.2，分子零点在 1，没有约去任何极点。

## 作答

因果性要求响应向右延伸，收敛域为 \(|z|>0.5\)。单位圆包含在其中，故能讨论频率响应。代入 1 检查直流增益确为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-25/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-27/)
