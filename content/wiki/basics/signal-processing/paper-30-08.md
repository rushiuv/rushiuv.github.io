{
  "title": "环形收敛域决定左右边序列",
  "description": "中国石油大学 2021 · 第一题第7小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第7小题

已知某离散系统的象函数为

\[
F_b(z)=\frac{2z^2}{z^2-z-2}
\]

计算收敛域为 \(1<|z|<2\) 时对应的原序列 \(f(k)\)。

## 解题过程

双边 Z 变换 \(F=2z^2/(z^2-z-2)\)，收敛域为 \(1<|z|<2\)，求原序列。

**第 1 步**　先看收敛域在极点的哪一侧。同一有理式的两种展开分别为

\[
\frac{1}{1-az^{-1}}=\sum_{n=0}^{\infty}a^nz^{-n},\quad |z|>|a|
\]

\[
\frac{1}{1-az^{-1}}=-\sum_{m=1}^{\infty}(z/a)^m,\quad |z|<|a|
\]

内域从一次正幂开始，首样值在负一拍。

**第 2 步**　拆成

\[
\frac43z/(z-2)+\frac23z/(z+1)
\]

**第 3 步**　环域在极点 2 的内侧，对应负时间展开，带一个负号且到 \(k=-1\) 为止。

**第 4 步**　在极点负一外侧则对应从零开始的右边序列。

## 作答

\[
f[k]=-\tfrac43\,2^ku[-k-1]+\tfrac23(-1)^ku[k]
\]

零时刻只有第二项，不能把左边序列也算进来。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-07/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-09/)
