{
  "title": "环形收敛域中的负时间样值",
  "description": "南京大学 2021 · 第一题第7小题(a) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第7小题(a)

已知

\[
X(z)=\frac{z+2}{2z^2-7z+3}
\]

\(\frac12<|z|<3\)，则序列值 \(x(-1)=\)＿＿，\(x(0)=\)＿＿。

**本题各问**　**环形收敛域中的负时间样值**　·　[环形收敛域的常数项](/wiki/basics/signal-processing/paper-17-10/)

## 解题过程

**本问**　环形收敛域中的负时间样值

\[
X(z)=(z+2)/(2z^2-7z+3)
\]

\(1/2<|z|<3\)，求 \(x[-1]\)。

**第 1 步**　先看收敛域在极点的哪一侧。同一有理式的两种展开分别为

\[
\frac{1}{1-az^{-1}}=\sum_{n=0}^{\infty}a^nz^{-n},\quad |z|>|a|
\]

\[
\frac{1}{1-az^{-1}}=-\sum_{m=1}^{\infty}(z/a)^m,\quad |z|<|a|
\]

内域从一次正幂开始，首样值在负一拍。

**第 2 步**　分解得

\[
X=1/(z-3)-1/[2(z-1/2)]
\]

**第 3 步**　第一项在内侧展开为 \(-(1+z/3+\cdots)/3\)，第二项在外侧只含负幂。

**第 4 步**　负一拍对应 \(z^1\) 的系数。

## 作答

\(x[-1]=-1/9\)。汇编末行漏了负号，直接按几何级数展开可核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-08/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-10/)
