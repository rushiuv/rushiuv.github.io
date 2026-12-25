{
  "title": "因果条件下两个极点都要保留",
  "description": "广州大学 2021 · 第四题第2小题(2b) · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第四题第2小题(2b)

有一连续时间 LTI 系统，其输入 \(x(t)\) 和输出 \(y(t)\) 由下列微分方程所关联。

\[
\frac{d^2y(t)}{dt^2}-\frac{dy(t)}{dt}-2y(t)=x(t)
\]

设 \(X(s)\) 和 \(Y(s)\) 分别是 \(x(t)\) 和 \(y(t)\) 的拉普拉斯变换，\(H(s)\) 是系统单位冲激响应 \(h(t)\) 的拉普拉斯变换。

（1）求 \(H(s)\)，画出 \(H(s)\) 的零极点图。

（2）对下列每一种情况求 \(h(t)\)。① 系统是稳定的。② 系统是因果的。③ 系统既不稳定又不是因果的。

**本题各问**　[二阶微分方程的零极点](/wiki/basics/signal-processing/paper-09-33/)　·　[稳定条件迫使冲激响应双边](/wiki/basics/signal-processing/paper-09-34/)　·　**因果条件下两个极点都要保留**　·　[既非因果又不稳定的收敛域](/wiki/basics/signal-processing/paper-09-36/)

## 解题过程

**本问**　因果条件下两个极点都要保留

给 \(H=1/[(s-2)(s+1)]\)，要求因果，求 \(h\)。

**第 1 步**　对分母做部分分式展开。

\[
H(s)=\frac13\left(\frac1{s-2}-\frac1{s+1}\right)
\]

极点在 2 和负一。要求稳定时收敛带应跨过零，要求因果时则在最右极点以右，两种反变换因此不同。

**第 2 步**　因果性排除负时间支撑，故两个极点均作右边展开，公共收敛域为 \(\Re s>2\)。

**第 3 步**　正二处留数 \(1/3\)，负一处为 \(-1/3\)。

## 作答

\[
h=\tfrac13(e^{2t}-e^{-t})u(t).
\]

 正时间有增长项，因果但不稳定。零点右极限为零，符合分母比分子高两阶。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-34/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-36/)
