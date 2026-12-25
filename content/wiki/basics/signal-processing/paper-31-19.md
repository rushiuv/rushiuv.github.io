{
  "title": "因果系统的极点是否在单位圆内",
  "description": "中南大学 2021 · 第六题(4) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(4)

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

**本题各问**　[由二阶差分方程求传函](/wiki/basics/signal-processing/paper-31-16/)　·　[从历史样点确定齐次模态](/wiki/basics/signal-processing/paper-31-17/)　·　[半衰输入为何激起增长项](/wiki/basics/signal-processing/paper-31-18/)　·　**因果系统的极点是否在单位圆内**

## 解题过程

**本问**　因果系统的极点是否在单位圆内

已知因果

\[
H=z(z-2)/[(z-1)(z-3)]
\]

判断稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　极点为一和三，因果收敛域 \(|z|>3\) 不含单位圆。

**第 3 步**　按外域展开，冲激响应为

\[
h[k]=\tfrac12(1+3^k)u[k]
\]

## 作答

不稳定。单位样值本身就是一个有界输入，输出却趋于无穷，足以构成反例。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-18/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-20/)
