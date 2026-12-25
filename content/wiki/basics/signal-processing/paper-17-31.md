{
  "title": "从阶跃变换还原二阶差分方程",
  "description": "南京大学 2021 · 第十题第1小题(b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题第1小题(b)

已知因果 LTI 离散系统的阶跃响应的 \(z\) 变换为

\[
G(z)=\frac{z^3-\frac12z^2}{z^3-\frac14z^2-\frac58z-\frac18}
\]

（1）求单位冲激响应 \(h(n)\) 和系统的差分方程。

（2）画出系统函数 \(H(z)\) 的极零图和在 \(0\sim2\pi\) 上的幅频响应曲线，并判断该系统是何种类型的滤波器。

（3）画出使用最少延时单元的系统框图。

（4）已知全响应 \(y(0)=2\)、\(y(1)=-1\)，且输入 \(x(n)=u(n)\)，求 \(n\ge0\) 时零输入响应 \(y_{zi}(n)\)。

**本题各问**　[先把阶跃响应变成冲激响应](/wiki/basics/signal-processing/paper-17-30/)　·　**从阶跃变换还原二阶差分方程**　·　[单位圆走一圈时增益怎样变化](/wiki/basics/signal-processing/paper-17-32/)　·　[反馈和前馈共享两级存储](/wiki/basics/signal-processing/paper-17-33/)　·　[已知前两拍全响应怎样分离零输入项](/wiki/basics/signal-processing/paper-17-34/)

## 解题过程

**本问**　从阶跃变换还原二阶差分方程

已知阶跃响应变换

\[
G=z^2(z-1/2)/[(z-1)(z+1/2)(z+1/4)]
\]

求差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　乘阶跃的逆系统 \(1-z^{-1}\) 后，分母仅剩两个极点。

**第 3 步**　按 \(z^{-1}\) 排列，分母系数为 1、3/4、1/8，分子系数为 1、−1/2。

## 作答

\[
\begin{aligned}&y[n]+\tfrac34y[n-1]+\tfrac18y[n-2]\\&\quad =x[n]-\tfrac12x[n-1]\end{aligned}
\]

输入中的阶跃极点不能当作系统状态。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-30/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-32/)
