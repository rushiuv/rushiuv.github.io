{
  "title": "加权指数与系统极点重合",
  "description": "武汉理工大学 2021 · 第九题(4b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第九题(4b)

已知某系统，输入信号分别为

\[
e_1(t)=2^k\varepsilon(k)
\]

、

\[
e_2(t)=\varepsilon(k)
\]

 时，得到的响应分别为

\[
r_1(t)=[\frac23(-1)^k-(-2)^k+\frac132^k]\varepsilon(k)
\]

\[
r_2(t)=[\frac12(-1)^k-\frac23(-2)^k+\frac16]\varepsilon(k)
\]

求（1）系统函数 \(H(z)\) 及其单位冲激响应 \(h(k)\)。

（2）写出系统的差分方程。

（3）画出系统框图。

（4）若输入激励

\[
e(k)=k(-2)^k\varepsilon(k)
\]

\(r(-1)=0\)，\(r(-2)=1/2\)，求对应零输入、零状态响应和全响应。

**本题各问**　[两次同初态实验反求系统函数](/wiki/basics/signal-processing/paper-22-27/)　·　[从差分实验得到单位样值响应](/wiki/basics/signal-processing/paper-22-27b/)　·　[从负实极点得到递推系数](/wiki/basics/signal-processing/paper-22-28/)　·　[两拍反馈的实现图](/wiki/basics/signal-processing/paper-22-29/)　·　[负下标初值求零输入项](/wiki/basics/signal-processing/paper-22-30/)　·　**加权指数与系统极点重合**　·　[叠加后首拍是否符合原方程](/wiki/basics/signal-processing/paper-22-32/)

## 解题过程

**本问**　加权指数与系统极点重合

\[
r[k]+3r[k-1]+2r[k-2]=k(-2)^ku[k]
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

**第 2 步**　用

\[
h[k]=[2(-2)^k-(-1)^k]u[k]
\]

 卷积。

**第 3 步**　第一项得到 \(k(k+1)(-2)^k\)，第二项需减去

\[
(-1)^k\sum_{m=0}^km2^m
\]

其中有限和为 \(2+(k-1)2^{k+1}\)。

**第 4 步**

\[
r_{zs}=(k^2-k+2)(-2)^k-2(-1)^k,\quad k\ge0
\]

## 作答

零、一、二号应为零、负二、十四。参考解的正一次项无法通过一号递推，故用负一次项。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-30/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-32/)
