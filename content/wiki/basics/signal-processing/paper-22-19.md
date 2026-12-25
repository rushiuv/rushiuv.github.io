{
  "title": "离散线谱经移频再低通",
  "description": "武汉理工大学 2021 · 第六题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题

已知某系统的框图如图所示，其中

\[
e(t)=\sum_{n=-\infty}^{+\infty}e^{jnt}
\]

\(h_1(t)=e^{-|t|}\)，\(s(t)=\cos t\)，

\[
H_2(j\omega)=\begin{cases}1,&|\omega|<1.5\\0,&\mathrm{other}\end{cases}
\]

试求输出 \(r(t)\) 并画出其频谱图。

![题图](/images/signal819/diagrams/22-19.svg)

## 解题过程

输入

\[
\sum_{n\in\mathbb Z}e^{jnt}
\]

先经 \(h_1=e^{-|t|}\)，再乘 \(\cos t\)，最后通过 \(|\omega|<1.5\) 的单位低通，求输出及谱图。

**第 1 步**　先由双边衰减指数得到第一级频响。

\[
H_1(j\omega)=\frac1{1+j\omega}+\frac1{1-j\omega}=\frac2{1+\omega^2}
\]

任一整数频点的系数在乘余弦后，变成左右相邻两个系数的算术平均值。

**第 2 步**　第一段将第 \(n\) 根系数变为 \(a_n=2/(1+n^2)\)。

**第 3 步**　乘余弦使第 \(k\) 根变为 \((a_{k-1}+a_{k+1})/2\)。

**第 4 步**　低通仅保留零及正负一，对应系数一和两个 \(6/5\)。

**第 5 步**

\[
r(t)=1+\tfrac{12}5\cos t
\]

![离散线谱经移频再低通](/images/signal819/papers/paper-22-19.svg)

## 作答

在零频标面积 \(2\pi\)，正负一各标 \(12\pi/5\)。后两根均高于中央，不能把双边冲激面积当余弦幅度。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-18/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-20/)
