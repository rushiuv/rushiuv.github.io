{
  "title": "用直流增益锁定第二个极点",
  "description": "中国石油大学 2021 · 第六题(1a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(1a)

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

**本题各问**　**用直流增益锁定第二个极点**　·　[传递函数怎样映射到四个系数](/wiki/basics/signal-processing/paper-30-21/)　·　[因果性如何确定稳定性](/wiki/basics/signal-processing/paper-30-22/)　·　[两拍间隔的冲激怎样激发系统](/wiki/basics/signal-processing/paper-30-23/)　·　[交替正负输入对应哪个频点](/wiki/basics/signal-processing/paper-30-24/)

## 解题过程

**本问**　用直流增益锁定第二个极点

因果系统

\[
\begin{aligned}&y[k]+ay[k-1]+by[k-2]\\&\quad =f[k]+cf[k-1]+df[k-2]\end{aligned}
\]

 在原点有二阶零点，在 \(1/2\) 有一阶极点，\(H(1)=8/3\)。求 \(H\)。

**第 1 步**　将已知分母乘开并除以 \(z^2\)。

\[
(1-z^{-1}/2)(1-z^{-1}/4)=1-3z^{-1}/4+z^{-2}/8
\]

比较差分方程时，延迟项应全部保留在等号同一侧，移项后符号才改变。

**第 2 步**　同乘 \(z^2\) 后分子首项系数是 1，二重零点使分子只能为 \(z^2\)。

**第 3 步**　设另一极点为 \(p\)，则在 \(z=1\) 有 \(1/[(1-1/2)(1-p)]=8/3\)，解得 \(p=1/4\)。

## 作答

\[
H=\frac{z^2}{(z-1/2)(z-1/4)}
\]

直流增益对应单位圆上角度为零的点。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-19/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-21/)
