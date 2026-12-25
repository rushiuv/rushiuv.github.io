{
  "title": "从外侧收敛域读出因果序列",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 17 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 17 题（3 分）

已知 Z 变换及收敛域如下，求逆变换 \(x(n)\)。

\[
X(z)=\frac1{1-0.5z^{-1}},\qquad |z|>0.5
\]

## 解题过程

**第 1 步**　由外侧收敛域可知公比满足

\[
|0.5z^{-1}|<1
\]

**第 2 步**　按几何级数展开。

\[
X(z)=1+0.5z^{-1}+0.25z^{-2}+\cdots
\]

**第 3 步**　对照双边 Z 变换，负幂的系数就是非负时刻的样值。没有正幂项，故负时刻均为零。

## 作答

填

\[
x(n)=(0.5)^nu(n)
\]

---

[← 上一题](/wiki/basics/signal-processing/paper-01-16/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-19/)
