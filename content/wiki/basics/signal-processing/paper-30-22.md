{
  "title": "因果性如何确定稳定性",
  "description": "中国石油大学 2021 · 第六题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(2)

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

**本题各问**　[用直流增益锁定第二个极点](/wiki/basics/signal-processing/paper-30-20/)　·　[传递函数怎样映射到四个系数](/wiki/basics/signal-processing/paper-30-21/)　·　**因果性如何确定稳定性**　·　[两拍间隔的冲激怎样激发系统](/wiki/basics/signal-processing/paper-30-23/)　·　[交替正负输入对应哪个频点](/wiki/basics/signal-processing/paper-30-24/)

## 解题过程

**本问**　因果性如何确定稳定性

因果系统

\[
H=z^2/[(z-1/2)(z-1/4)]
\]

 是否稳定？

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　因果系统的冲激响应是右边序列，对应最外极点以外的收敛域。

**第 3 步**　两极点的模分别为二分之一和四分之一，所以单位圆上的所有频率都落在收敛域内部。

## 作答

\(|z|>1/2\) 包含单位圆，系统稳定。两种自然响应均按几何级数衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-21/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-23/)
