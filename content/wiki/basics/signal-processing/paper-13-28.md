{
  "title": "从一阶有理式还原递推",
  "description": "华南理工大学 2021 · 第十题(4) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题(4)

已知某离散时间系统的框图如下图所示。

（1）求系统函数 \(H(z)\)。（2）\(k\) 取何值时，系统 \(H(z)\) 是稳定的？（3）当 \(k=1\) 时，画出 \(H(z)\) 的零极点图，并求其收敛域。（4）当 \(k=1\) 时，求系统的差分方程。（5）设 \(x(n)=(\frac23)^n\)，求 \(y(n)\)。

![题图](/images/signal819/diagrams/13-25.svg)

**本题各问**　[共享一个延时的前馈与反馈](/wiki/basics/signal-processing/paper-13-25/)　·　[反馈权重稳定范围](/wiki/basics/signal-processing/paper-13-26/)　·　[一阶因果系统的零极点图](/wiki/basics/signal-processing/paper-13-27/)　·　**从一阶有理式还原递推**　·　[双边指数是系统的特征序列](/wiki/basics/signal-processing/paper-13-29/)

## 解题过程

**本问**　从一阶有理式还原递推

取 \(k=1\)，系统

\[
Y/X=(1-z^{-1}/4)/(1+z^{-1}/3)
\]

写差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　先交叉相乘，使分母作用在输出、分子作用在输入。

**第 3 步**　每个 \(z^{-1}\) 对应延迟一个样点。

**第 4 步**

\[
y[n]+\tfrac13y[n-1]=x[n]-\tfrac14x[n-1]
\]

## 作答

直接计算时把上一拍输出项移到右边，系数为负三分之一。输入冲激的第二个响应值应为 \(-7/12\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-27/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-29/)
