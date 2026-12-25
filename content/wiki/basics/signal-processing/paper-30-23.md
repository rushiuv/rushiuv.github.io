{
  "title": "两拍间隔的冲激怎样激发系统",
  "description": "中国石油大学 2021 · 第六题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(3)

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

**本题各问**　[用直流增益锁定第二个极点](/wiki/basics/signal-processing/paper-30-20/)　·　[传递函数怎样映射到四个系数](/wiki/basics/signal-processing/paper-30-21/)　·　[因果性如何确定稳定性](/wiki/basics/signal-processing/paper-30-22/)　·　**两拍间隔的冲激怎样激发系统**　·　[交替正负输入对应哪个频点](/wiki/basics/signal-processing/paper-30-24/)

## 解题过程

**本问**　两拍间隔的冲激怎样激发系统

因果系统

\[
H=z^2/[(z-1/2)(z-1/4)]
\]

输入

\[
\delta[k]+\delta[k-2]
\]

求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　分解为 \(2z/(z-1/2)-z/(z-1/4)\)。

**第 3 步**　两项选右边序列，得

\[
h[k]=[2(1/2)^k-(1/4)^k]u[k]
\]

**第 4 步**　后一个冲激到第二拍才起作用，把整个单位响应移后两拍。

## 作答

\[
y[k]=h[k]+h[k-2]
\]

前两拍为 1、3/4，第二拍索引 \(k=2\) 时增添一个完整的 \(h[0]\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-22/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-24/)
