{
  "title": "左边序列的负号与收敛圆",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 8 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 8 题（2 分）

从下列四个备选答案中选出正确答案。

已知离散时间信号如下，则其对应的 Z 变换为______。

\[
x(n)=-\left(-\frac12\right)^n u(-n-1)
\]

**A.**

\[
X(z)=\frac z{z-\tfrac12},\quad \lvert z\rvert>\tfrac12
\]

**B.**

\[
X(z)=\frac z{z-\tfrac12},\quad \lvert z\rvert<\tfrac12
\]

**C.**

\[
X(z)=\frac z{z+\tfrac12},\quad \lvert z\rvert<\tfrac12
\]

**D.**

\[
X(z)=\frac z{z+\tfrac12},\quad \lvert z\rvert>\tfrac12
\]

## 解题过程

**第 1 步**　记 \(a=-1/2\)。阶跃限定 \(n\le -1\)，所以求和上限是负一。

\[
X(z)=-\sum_{n=-\infty}^{-1}a^nz^{-n}
\]

**第 2 步**　令 \(m=-n\)，级数从 1 开始。

\[
X(z)=-\sum_{m=1}^{\infty}(z/a)^m
\]

公比模必须小于 1，因此只可能选 B 或 C。

**第 3 步**　用首项除以一减公比，保留最外面的负号。

\[
X(z)=-\frac{z/a}{1-z/a}=\frac z{z-a}=\frac z{z+1/2}
\]

## 作答

答 C。极点为负二分之一，收敛域在半径二分之一的圆内。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-07/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-09/)
