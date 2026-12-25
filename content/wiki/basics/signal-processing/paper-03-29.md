{
  "title": "由冲激响应还原微分方程",
  "description": "北京交通大学 2017 · 第三题第4小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第4小题(2)

已知某连续时间 LTI 系统的冲激响应

\[
h(t)=(3e^{-t}-2e^{-3t})u(t)
\]

（1）计算系统函数 \(H(s)\)，并判断系统是否因果、是否稳定。

（2）写出描述该系统的微分方程。

（3）画出其直接型模拟框图。

**本题各问**　[两个衰减项的极点与稳定性](/wiki/basics/signal-processing/paper-03-28/)　·　**由冲激响应还原微分方程**　·　[两个积分器实现二阶系统](/wiki/basics/signal-processing/paper-03-30/)

## 解题过程

**本问**　由冲激响应还原微分方程

已知

\[
h(t)=(3e^{-t}-2e^{-3t})u(t)
\]

建立输入输出微分方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　变换两项并通分，有 \(Y/X=(s+7)/(s^2+4s+3)\)。

**第 3 步**　将分母移至输出端，零状态下乘 \(s\) 对应求一次导数，乘平方对应二次导数。

**第 4 步**

\[
y''+4y'+3y=x'+7x.
\]

## 作答

分子一次所以右边不能漏掉 \(x'\)。常值输入的稳态增益 \(7/3\) 与冲激响应积分一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-28/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-30/)
