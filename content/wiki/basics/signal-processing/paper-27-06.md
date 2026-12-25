{
  "title": "从第一拍开始的负幂指数",
  "description": "长安大学 2021 · 第一题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第6小题

序列

\[
x(n)=a^{-n}\varepsilon(n-1)
\]

（\(n\) 为全体整数）的 \(z\) 变换为（　）。

**A.** \(\frac1{z-a},\ |z|>a\)

**B.**

\[
\frac z{z-a},\ |z|>a
\]

**C.**

\[
\frac a{z-a},\ |z|>a
\]

**D.**

\[
\frac z{z-a},\ |z|<a
\]

## 解题过程

给 \(a\ne0\)，求 \(a^{-n}u[n-1]\) 的 Z 变换。

**第 1 步**　为避免误读指数，写出头三项。

\[
X(z)=\frac1{az}+\frac1{a^2z^2}+\frac1{a^3z^3}+\cdots
\]

没有常数项，且首项含 \(a\) 的倒数。可据此直接检查备选式的无穷远展开。

**第 2 步**　从 \(n=1\) 开始求和，公比是 \(1/(az)\)。

**第 3 步**　首项也为这个比值，因此

\[
X=\frac{1/(az)}{1-1/(az)}=\frac1{az-1}.
\]

## 作答

收敛域 \(|z|>1/|a|\)。按印刷负指数，四个选项均不普遍匹配。误按 \(a^n\) 会得到 C 的形式。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-05/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-07/)
