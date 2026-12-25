{
  "title": "环形收敛域的常数项",
  "description": "南京大学 2021 · 第一题第7小题(b) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第7小题(b)

已知

\[
X(z)=\frac{z+2}{2z^2-7z+3}
\]

\(\frac12<|z|<3\)，则序列值 \(x(-1)=\)＿＿，\(x(0)=\)＿＿。

**本题各问**　[环形收敛域中的负时间样值](/wiki/basics/signal-processing/paper-17-09/)　·　**环形收敛域的常数项**

## 解题过程

**本问**　环形收敛域的常数项

\[
X(z)=(z+2)/(2z^2-7z+3)
\]

\(1/2<|z|<3\)，求 \(x[0]\)。

**第 1 步**　先看收敛域在极点的哪一侧。同一有理式的两种展开分别为

\[
\frac{1}{1-az^{-1}}=\sum_{n=0}^{\infty}a^nz^{-n},\quad |z|>|a|
\]

\[
\frac{1}{1-az^{-1}}=-\sum_{m=1}^{\infty}(z/a)^m,\quad |z|<|a|
\]

内域从一次正幂开始，首样值在负一拍。

**第 2 步**　写成 \(1/(z-3)-1/[2(z-1/2)]\)。

**第 3 步**　第一项按 \(z/3\) 展开，常数为 \(-1/3\)。

**第 4 步**　第二项先提取 \(z^{-1}\) 后按 \(1/(2z)\) 展开，没有常数。

## 作答

故 \(x[0]=-1/3\)。不能在收敛域外取 \(z=0\) 代替寻找常数项。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-09/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-11/)
