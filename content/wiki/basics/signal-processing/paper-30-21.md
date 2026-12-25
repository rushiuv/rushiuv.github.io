{
  "title": "传递函数怎样映射到四个系数",
  "description": "中国石油大学 2021 · 第六题(1b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(1b)

已知描述某因果离散 LTI 系统的差分方程为

\[
\begin{aligned}&y(k)+ay(k-1)+by(k-2)\\&\quad =f(k)+cf(k-1)+df(k-2)\end{aligned}
\]

其中的 \(a,b,c,d\) 均为实常数。该系统的系统函数具有如下特征。\(H(z)\) 在原点 \(z=0\) 有二阶零点，在 \(z=1/2\) 处有一阶极点，\(H(1)=8/3\)。

（1）计算该系统的系统函数，并确定常数 \(a,b,c,d\)。

（2）判断该系统的稳定性。

（3）当系统的输入为

\[
f_1(k)=\delta(k)+\delta(k-2)
\]

 时，计算系统的零状态响应 \(y_{zs1}(k)\)。

（4）如果系统的输入为 \(f_2(k)=(-1)^k\) 时，计算系统的零状态响应 \(y_{zs2}(k)\)。

**本题各问**　[用直流增益锁定第二个极点](/wiki/basics/signal-processing/paper-30-20/)　·　**传递函数怎样映射到四个系数**　·　[因果性如何确定稳定性](/wiki/basics/signal-processing/paper-30-22/)　·　[两拍间隔的冲激怎样激发系统](/wiki/basics/signal-processing/paper-30-23/)　·　[交替正负输入对应哪个频点](/wiki/basics/signal-processing/paper-30-24/)

## 解题过程

**本问**　传递函数怎样映射到四个系数

已知

\[
H=z^2/[(z-1/2)(z-1/4)]
\]

求

\[
\begin{aligned}&y[k]+ay[k-1]+by[k-2]\\&\quad =f[k]+cf[k-1]+df[k-2]\end{aligned}
\]

 的全部系数。

**第 1 步**　将已知分母乘开并除以 \(z^2\)。

\[
(1-z^{-1}/2)(1-z^{-1}/4)=1-3z^{-1}/4+z^{-2}/8
\]

比较差分方程时，延迟项应全部保留在等号同一侧，移项后符号才改变。

**第 2 步**　展开分母为 \(z^2-3z/4+1/8\)，分子分母同除以 \(z^2\)。

**第 3 步**　现在每个 \(z^{-1}\) 恰好代表一拍延时，把分母乘输出、分子乘输入即可逐项比对。

## 作答

\[
a=-3/4,\quad b=1/8,\quad c=d=0
\]

题面反馈项在等式左侧，读系数时无须变号。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-20/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-22/)
