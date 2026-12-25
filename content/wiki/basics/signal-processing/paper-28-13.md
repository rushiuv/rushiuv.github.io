{
  "title": "同时改变初始状态和输入",
  "description": "中国海洋大学 2021 · 第六题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(3)

已知某线性时不变离散时间系统。当初始状态一定，激励 \(x[n]=u[n]\) 时，系统全响应 \(y_1[n]=(1+2^n)u[n]\)；若初始状态不变，激励增大一倍时，系统全响应

\[
y_2[n]=[2-2^n+(-\frac12)^n]u[n]
\]

（1）求系统函数 \(H(z)\)。

（2）求描述系统的差分方程。

（3）当初始状态增大一倍，激励 \(x[n]=-u[n]\) 时，求系统的全响应 \(y_3[n]\)。

**本题各问**　[两次同初态阶跃实验求传函](/wiki/basics/signal-processing/paper-28-11/)　·　[系统函数还原输入延迟](/wiki/basics/signal-processing/paper-28-12/)　·　**同时改变初始状态和输入**

## 解题过程

**本问**　同时改变初始状态和输入

输入 \(u[n],2u[n]\) 时同初态响应为

\[
\begin{aligned}&y_1=(1+2^n)u[n],\\&\quad y_2=[2-2^n+(-1/2)^n]u[n]\end{aligned}
\]

初态翻倍、改送 \(-u[n]\)，求总响应。

**第 1 步**　把相同的初态项记为 \(v\)，单位阶跃的零状态输出记为 \(g\)。

\[
y_1=v+g,\quad y_2=v+2g
\]

相减得到 \(g=y_2-y_1\)。再消去 \(g\) 得 \(v=2y_1-y_2\)。

**第 2 步**　设原零输入部分为 \(a\)，单位阶跃零状态部分为 \(b\)。

**第 3 步**　由

\[
a+b=y_1,a+2b=y_2
\]

 解出

\[
a=2y_1-y_2,b=y_2-y_1
\]

**第 4 步**　新输出为 \(2a-b=5y_1-3y_2\)。

**第 5 步**

\[
y_3=[-1+8\cdot2^n-3(-1/2)^n]u[n]
\]

## 作答

在零号两次旧响应均为二，故新值为四。负号只作用于输入引起的部分。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-12/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-14/)
