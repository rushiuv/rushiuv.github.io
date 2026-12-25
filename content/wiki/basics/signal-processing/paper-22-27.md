{
  "title": "两次同初态实验反求系统函数",
  "description": "武汉理工大学 2021 · 第九题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第九题(1)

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

**本题各问**　**两次同初态实验反求系统函数**　·　[从差分实验得到单位样值响应](/wiki/basics/signal-processing/paper-22-27b/)　·　[从负实极点得到递推系数](/wiki/basics/signal-processing/paper-22-28/)　·　[两拍反馈的实现图](/wiki/basics/signal-processing/paper-22-29/)　·　[负下标初值求零输入项](/wiki/basics/signal-processing/paper-22-30/)　·　[加权指数与系统极点重合](/wiki/basics/signal-processing/paper-22-31/)　·　[叠加后首拍是否符合原方程](/wiki/basics/signal-processing/paper-22-32/)

## 解题过程

**本问**　两次同初态实验反求系统函数

同初态两次输入为 \(2^ku[k],u[k]\)，输出分别为

\[
[2(-1)^k/3-(-2)^k+2^k/3]u[k]
\]

 与

\[
[(-1)^k/2-2(-2)^k/3+1/6]u[k]
\]

求传函。

**第 1 步**　两次实验都含同一个初态响应。把总输出写成 \(r_i=r_x+h*f_i\)，两式相减便有

\[
r_1-r_2=h*(f_1-f_2)
\]

此时才能直接用差输出和差输入的变换相除。回到有历史值的递推时需重新计入初态。

**第 2 步**　同初态相减后零输入项相消。

**第 3 步**　令 \(q=z^{-1}\)，差输入为 \(1/(1-2q)-1/(1-q)\)，差输出为

\[
\begin{aligned}&1/[6(1+q)]-1/[3(1+2q)]\\&\quad +1/[3(1-2q)]-1/[6(1-q)]\end{aligned}
\]

**第 4 步**　相除得

\[
H=\frac1{(1+q)(1+2q)}
\]

## 作答

用单次实验的总响应除以输入会把初始储能混入系统函数。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-26/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-27b/)
