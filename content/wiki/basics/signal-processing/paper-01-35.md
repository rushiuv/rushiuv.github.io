{
  "title": "冲激响应的全部可能形式与稳定性",
  "description": "北京工业大学 2021 · 822 信号与系统 · 分析计算证明题 · 第 26 题（15 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析计算证明题 · 第 26 题（15 分）

某离散滤波器的传递函数如下，极点位于 1 和 0.5。

\[
H(z)=\frac{1+2z^{-1}+z^{-2}}{(1-0.5z^{-1})(1-z^{-1})}
\]

（1）求所有可能的冲激响应，并写出对应的收敛域。

（2）判断滤波器是否稳定。

## 解题过程

**第 1 步**　令 \(q=z^{-1}\)。分子分母同次，先长除，再拆分。

\[
H=2+\frac{A}{1-q}+\frac{B}{1-q/2}
\]

同乘分母并比较常数项和一次项，得

\[
A+B=-1,\qquad -A/2-B=5
\]

解得 \(A=8\)，\(B=-9\)。常数 2 对应单位样值的两倍。

**第 2 步**　先确定每个极点对应的两种逆变换。外侧展开为负幂，内侧展开为正幂。

\[
\frac1{1-az^{-1}}\longleftrightarrow\begin{cases}a^nu[n],&|z|>|a|\\-a^nu[-n-1],&|z|<|a|\end{cases}
\]

**第 3 步**　外域 \(|z|>1\)，两项均向右。

\[
h_1[n]=2\delta[n]+(8-9\cdot 2^{-n})u[n]
\]

**第 4 步**　内域 \(|z|<0.5\)，两项均向左。

\[
h_2[n]=2\delta[n]+(9\cdot 2^{-n}-8)u[-n-1]
\]

**第 5 步**　环域 \(0.5<|z|<1\)，极点 1 对应左边序列，极点 0.5 对应右边序列。

\[
h_3[n]=2\delta[n]-8u[-n-1]-9\cdot 2^{-n}u[n]
\]

## 作答

共三种。单位圆上有未被抵消的极点 1，没有一种收敛域能包含整个单位圆，所以三种系统都不满足 BIBO 稳定条件。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-34/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-39/)
