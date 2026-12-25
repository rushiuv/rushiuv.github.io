{
  "title": "两个指数差除以时间",
  "description": "福州大学 2021 · 第一题第4小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第4小题

求拉普拉斯变换

\[
\mathcal L[\frac{e^{-3t-e^{-2t}}}t]
\]

原卷第二个指数排在上标位置，另核对两指数相减的读法。

## 解题过程

若严格按嵌套指数读，分子在零点趋于 \(e^{-1}\)，被积函数与 \(1/t\) 同阶，单边积分在下限发散。以下仅对分子为两个指数之差时求解。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　先合起来再积分，单独两项在原点都发散。

**第 3 步**　注意对参数 \(a\) 求导有

\[
\partial_a e^{-at}=-te^{-at}
\]

所以原信号等于 \(-\int_2^3e^{-at}da\)。

**第 4 步**

\[
X(s)=-\int_2^3\frac{da}{s+a}=\ln\frac{s+2}{s+3}
\]

## 作答

收敛半平面 \(\Re s>-2\)。对实正 \(s\) 结果应为负，这可检查对数内的比值是否写反。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-03/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-05/)
