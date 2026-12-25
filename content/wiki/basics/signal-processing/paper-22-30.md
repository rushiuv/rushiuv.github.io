{
  "title": "负下标初值求零输入项",
  "description": "武汉理工大学 2021 · 第九题(4a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第九题(4a)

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

**本题各问**　[两次同初态实验反求系统函数](/wiki/basics/signal-processing/paper-22-27/)　·　[从差分实验得到单位样值响应](/wiki/basics/signal-processing/paper-22-27b/)　·　[从负实极点得到递推系数](/wiki/basics/signal-processing/paper-22-28/)　·　[两拍反馈的实现图](/wiki/basics/signal-processing/paper-22-29/)　·　**负下标初值求零输入项**　·　[加权指数与系统极点重合](/wiki/basics/signal-processing/paper-22-31/)　·　[叠加后首拍是否符合原方程](/wiki/basics/signal-processing/paper-22-32/)

## 解题过程

**本问**　负下标初值求零输入项

递推

\[
r[k]+3r[k-1]+2r[k-2]=e[k]
\]

\[
r[-1]=0,r[-2]=1/2
\]

求零输入响应。

**第 1 步**　先把激励置零，逐拍代入历史值。

\[
r[0]=-3\cdot0-2\cdot(1/2)=-1
\]

\[
r[1]=-3(-1)-2\cdot0=3
\]

这两个数可用来独立检验齐次解的系数。

**第 2 步**　撤去输入后根为负一和负二，设

\[
r_{zi}=A(-1)^k+B(-2)^k
\]

**第 3 步**　用两拍历史列出 \(-A-B/2=0\) 与 \(A+B/4=1/2\)。

**第 4 步**

\[
r_{zi}[k]=(-1)^k-2(-2)^k,\quad k\ge0
\]

## 作答

零号输出负一，直接由递推得负二乘半，也为负一。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-29/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-31/)
