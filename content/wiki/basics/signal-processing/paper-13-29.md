{
  "title": "双边指数是系统的特征序列",
  "description": "华南理工大学 2021 · 第十题(5) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题(5)

已知某离散时间系统的框图如下图所示。

（1）求系统函数 \(H(z)\)。（2）\(k\) 取何值时，系统 \(H(z)\) 是稳定的？（3）当 \(k=1\) 时，画出 \(H(z)\) 的零极点图，并求其收敛域。（4）当 \(k=1\) 时，求系统的差分方程。（5）设 \(x(n)=(\frac23)^n\)，求 \(y(n)\)。

![题图](/images/signal819/diagrams/13-25.svg)

**本题各问**　[共享一个延时的前馈与反馈](/wiki/basics/signal-processing/paper-13-25/)　·　[反馈权重稳定范围](/wiki/basics/signal-processing/paper-13-26/)　·　[一阶因果系统的零极点图](/wiki/basics/signal-processing/paper-13-27/)　·　[从一阶有理式还原递推](/wiki/basics/signal-processing/paper-13-28/)　·　**双边指数是系统的特征序列**

## 解题过程

**本问**　双边指数是系统的特征序列

\[
H=(1-kz^{-1}/4)/(1+kz^{-1}/3)
\]

输入 \(x[n]=(2/3)^n\) 未乘阶跃，求因果实现的卷积输出。

**第 1 步**　对双边指数 \(a^n\)，卷积中每个延迟项产生因子 \(a^{-k}\)。

\[
y[n]=a^n\sum_kh[k]a^{-k}=a^nH(a)
\]

这一步须确认 \(a\) 落在系统收敛域内。它与从第零拍才接通的右边指数不同。

**第 2 步**　若底数落在收敛域，卷积每一项都能提出 \((2/3)^n\)，余和等于 \(H(2/3)\)。

**第 3 步**　代入得

\[
y[n]=\frac{1-3k/8}{1+k/2}(2/3)^n
\]

## 作答

要求 \(|k|<2\)。沿用上一问 \(k=1\) 时系数为 \(5/12\)。若改成右边指数，起始瞬间还会有暂态，不能直接套用。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-28/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)
