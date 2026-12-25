{
  "title": "单位圆外的因果极点",
  "description": "北京交通大学 2017 · 第四题第1小题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第1小题(2)

已知某因果离散 LTI 系统的模拟框图如图 5 所示，图中 \(q_1[k]\) 和 \(q_2[k]\) 是系统的状态变量。

（1）写出描述该系统输入和输出关系的差分方程。

（2）求出该系统的系统函数 \(H(z)\) 和单位脉冲响应 \(h[k]\)，并判断该系统是否稳定。

（3）写出描述该系统的状态方程和输出方程。

![题图](/images/signal819/diagrams/03-35.svg)

**本题各问**　[从两条反馈支路消去中间量](/wiki/basics/signal-processing/paper-03-35/)　·　**单位圆外的因果极点**　·　[状态排列与反馈符号](/wiki/basics/signal-processing/paper-03-37/)

## 解题过程

**本问**　单位圆外的因果极点

因果系统满足

\[
\begin{aligned}&y[k]+5y[k-1]+6y[k-2]\\&\quad =x[k]+x[k-1]\end{aligned}
\]

求系统函数、脉冲响应和稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　零状态变换后令 \(r=z^{-1}\)，通分拆项

\[
H(z)=\frac{1+r}{(1+2r)(1+3r)}=\frac{-1}{1+2r}+\frac2{1+3r}.
\]

 因果性要求 \(|z|>3\)。

**第 3 步**　两个几何级数都向右展开。

## 作答

\[
h[k]=(2(-3)^k-(-2)^k)u[k].
\]

 绝对和发散，故不稳定。前两拍为 1、负四，满足原递推。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-35/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-37/)
