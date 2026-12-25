{
  "title": "从负实极点得到递推系数",
  "description": "武汉理工大学 2021 · 第九题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第九题(2)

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

**本题各问**　[两次同初态实验反求系统函数](/wiki/basics/signal-processing/paper-22-27/)　·　[从差分实验得到单位样值响应](/wiki/basics/signal-processing/paper-22-27b/)　·　**从负实极点得到递推系数**　·　[两拍反馈的实现图](/wiki/basics/signal-processing/paper-22-29/)　·　[负下标初值求零输入项](/wiki/basics/signal-processing/paper-22-30/)　·　[加权指数与系统极点重合](/wiki/basics/signal-processing/paper-22-31/)　·　[叠加后首拍是否符合原方程](/wiki/basics/signal-processing/paper-22-32/)

## 解题过程

**本问**　从负实极点得到递推系数

已由两次同初态实验得到

\[
H=1/[(1+z^{-1})(1+2z^{-1})]
\]

写输入 \(e\) 与输出 \(r\) 的差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　展开分母得到一、三、二，分别对应当前输出和过去两拍。

**第 3 步**　将整个分母乘到输出端。

**第 4 步**

\[
r[k]+3r[k-1]+2r[k-2]=e[k]
\]

## 作答

将输入置零，代入 \((-1)^k\) 或 \((-2)^k\) 都应满足方程，可检验符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-27b/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-29/)
