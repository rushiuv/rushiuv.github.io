{
  "title": "负底数的左右序列变换",
  "description": "西安邮电大学 2021 · 第一题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第9小题

\[
f(k)=-6(-\frac13)^k\varepsilon(k)-9(-\frac12)^k\varepsilon(-k-1)
\]

 的象函数 \(F(z)=\)＿＿。

## 解题过程

求

\[
-6(-1/3)^ku[k]-9(-1/2)^ku[-k-1]
\]

 的双边 Z 变换。

**第 1 步**　先看收敛域在极点的哪一侧。同一有理式的两种展开分别为

\[
\frac{1}{1-az^{-1}}=\sum_{n=0}^{\infty}a^nz^{-n},\quad |z|>|a|
\]

\[
\frac{1}{1-az^{-1}}=-\sum_{m=1}^{\infty}(z/a)^m,\quad |z|<|a|
\]

内域从一次正幂开始，首样值在负一拍。

**第 2 步**　右项对应 \(-6z/(z+1/3)\)，要求 \(|z|>1/3\)。

**第 3 步**　左序列反号后给 \(9z/(z+1/2)\)，要求 \(|z|<1/2\)。

**第 4 步**　通分后一次项恰好相消。

## 作答

\[
F=\frac{3z^2}{(z+1/3)(z+1/2)},\quad1/3<|z|<1/2.
\]

 两端都是开边界。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-09/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-11/)
