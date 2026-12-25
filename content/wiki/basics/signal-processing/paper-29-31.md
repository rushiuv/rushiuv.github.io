{
  "title": "由修正的两个零点恢复递推系数",
  "description": "中国科学院大学 2021 · 第七题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第2小题

某 LTI 系统中，输入 \(x(n)=(1/6)^nu(n)\) 时，输出

\[
y(n)=[a(\frac12)^n+10(\frac13)^n]u(n)
\]

输入 \(x(n)=(-1)^n\) 时，输出 \(y(n)=\frac74(-1)^n\)。

（1）求系统函数。

（2）确定系统差分方程。

（3）确定该系统的因果性、稳定性。

**本题各问**　[两组输入如何确定未知指数权重](/wiki/basics/signal-processing/paper-29-30/)　·　**由修正的两个零点恢复递推系数**　·　[从右边指数响应判断因果性和稳定性](/wiki/basics/signal-processing/paper-29-32/)

## 解题过程

**本问**　由修正的两个零点恢复递推系数

已知 \(q=z^{-1}\)，

\[
H=(1-q/6)(1-2q)/[(1-q/2)(1-q/3)]
\]

求差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　展开分子为 \(1-13q/6+q^2/3\)，分母为 \(1-5q/6+q^2/6\)。

**第 3 步**　分母乘输出，分子乘输入，每个 \(q\) 代表一拍延迟。

## 作答

\[
\begin{aligned}&y[n]-\tfrac56y[n-1]+\tfrac16y[n-2]\\&\quad =x[n]-\tfrac{13}6x[n-1]+\tfrac13x[n-2]\end{aligned}
\]

首拍直通增益为 1，与初始输出 \(-9+10\) 相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-30/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-32/)
