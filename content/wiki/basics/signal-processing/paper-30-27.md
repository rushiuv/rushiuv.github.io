{
  "title": "滑动平均的窗口端点",
  "description": "中国石油大学 2021 · 第八题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(1)

在对离散时间信号的处理中，常常要用到滑动平均滤波器。该滤波器的输出 \(y(k)\) 等于 \(k,k-1,\ldots,k-M+1\) 时刻输入的平均值。

（1）确定系统零状态响应 \(y(k)\) 和激励 \(f(k)\) 满足的差分方程。

（2）计算系统的系统函数 \(H(z)\)。

（3）计算 \(M=3\) 时的系统函数零极点。

（4）上述系统在实现时，对延时器和存储的要求较高。在应用中，可采用如下形式的递归系统来代替 \(y(k)=ay(k-1)+bf(k)\)。对于 \(f(k)=c\)，要求递归系统的响应和 \(M=3\) 时的滑动平均滤波器的响应相同，确定 \(a\) 和 \(b\) 之间应满足的关系。

**本题各问**　**滑动平均的窗口端点**　·　[有限几何级数与滑动平均滤波器](/wiki/basics/signal-processing/paper-30-28/)　·　[三点平均的零点与极点](/wiki/basics/signal-processing/paper-30-29/)　·　[常数输入相同能否保证滤波器等价](/wiki/basics/signal-processing/paper-30-30/)

## 解题过程

**本问**　滑动平均的窗口端点

输出取当前及之前共 \(M\) 个样值的平均，写出差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　从当前 \(f[k]\) 向前数，最后一个是 \(f[k-M+1]\)。

**第 3 步**　两端都计入，正好有 \(M\) 项，每项都占 \(1/M\)。

## 作答

\[
y[k]=\frac1M\sum_{r=0}^{M-1}f[k-r]
\]

相邻两窗相减还得到

\[
y[k]-y[k-1]=(f[k]-f[k-M])/M
\]

只添加最新值并移走最老值。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-26/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-28/)
