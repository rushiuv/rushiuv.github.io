{
  "title": "从负一拍和正一拍分别求和",
  "description": "陆军工程大学 2021 · 第三题第3小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题(1)

（1）求序列

\[
x(n)=2^{n-1}u(-n-1)+(\frac12)^nu(n-1)
\]

 的双边 \(z\) 变换 \(X(z)\)，并注明收敛域。

（2）已知因果序列 \(x(n)\) 的 \(z\) 变换

\[
X(z)=\frac{2z^2}{2z^2-7z+3}
\]

求对应的时域序列 \(x(n)\)。

**本题各问**　**从负一拍和正一拍分别求和**　·　[因果性指定两个右边指数](/wiki/basics/signal-processing/paper-15-21/)

## 解题过程

**本问**　从负一拍和正一拍分别求和

求

\[
2^{n-1}u[-n-1]+(1/2)^nu[n-1]
\]

 的双边 Z 变换和收敛域。

**第 1 步**　负拍部分令 \(m=-n\)，正拍部分保留原下标。

\[
X(z)=\frac12\sum_{m=1}^\infty(z/2)^m+\sum_{n=1}^\infty(1/(2z))^n
\]

两串均从 1 开始，原信号的零拍必须为零。

**第 2 步**　令 \(r=z^{-1}\)。

**第 3 步**　左侧以 \(-1\) 为最后一拍，按负时间求和得 \(-1/[2(1-2r)]\)，要求 \(|z|<2\)。

**第 4 步**　右侧从一拍开始，几何和为 \(r/[2(1-r/2)]\)，要求 \(|z|>1/2\)。

## 作答

\[
X=\tfrac12\left(\frac r{1-r/2}-\frac1{1-2r}\right).
\]

 两域交集 \(1/2<|z|<2\)，零拍原信号为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-19/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-21/)
