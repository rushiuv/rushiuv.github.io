{
  "title": "系统函数还原输入延迟",
  "description": "中国海洋大学 2021 · 第六题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(2)

已知某线性时不变离散时间系统。当初始状态一定，激励 \(x[n]=u[n]\) 时，系统全响应 \(y_1[n]=(1+2^n)u[n]\)；若初始状态不变，激励增大一倍时，系统全响应

\[
y_2[n]=[2-2^n+(-\frac12)^n]u[n]
\]

（1）求系统函数 \(H(z)\)。

（2）求描述系统的差分方程。

（3）当初始状态增大一倍，激励 \(x[n]=-u[n]\) 时，求系统的全响应 \(y_3[n]\)。

**本题各问**　[两次同初态阶跃实验求传函](/wiki/basics/signal-processing/paper-28-11/)　·　**系统函数还原输入延迟**　·　[同时改变初始状态和输入](/wiki/basics/signal-processing/paper-28-13/)

## 解题过程

**本问**　系统函数还原输入延迟

同初态阶跃实验给出

\[
H=(-3.5z^{-1}+2z^{-2})/(1-1.5z^{-1}-z^{-2})
\]

写差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　把分母乘在输出变换上，每个负幂相当于一次单位延迟。

**第 3 步**　注意右侧第一项已延迟一拍。

**第 4 步**

\[
\begin{aligned}&y[n]-1.5y[n-1]-y[n-2]\\&\quad =-3.5x[n-1]+2x[n-2]\end{aligned}
\]

## 作答

将输入置零，特征根二与负二分之一，正好解释实验里的两种指数模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-11/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-13/)
