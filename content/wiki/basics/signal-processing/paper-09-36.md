{
  "title": "既非因果又不稳定的收敛域",
  "description": "广州大学 2021 · 第四题第2小题(2c) · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第四题第2小题(2c)

有一连续时间 LTI 系统，其输入 \(x(t)\) 和输出 \(y(t)\) 由下列微分方程所关联。

\[
\frac{d^2y(t)}{dt^2}-\frac{dy(t)}{dt}-2y(t)=x(t)
\]

设 \(X(s)\) 和 \(Y(s)\) 分别是 \(x(t)\) 和 \(y(t)\) 的拉普拉斯变换，\(H(s)\) 是系统单位冲激响应 \(h(t)\) 的拉普拉斯变换。

（1）求 \(H(s)\)，画出 \(H(s)\) 的零极点图。

（2）对下列每一种情况求 \(h(t)\)。① 系统是稳定的。② 系统是因果的。③ 系统既不稳定又不是因果的。

**本题各问**　[二阶微分方程的零极点](/wiki/basics/signal-processing/paper-09-33/)　·　[稳定条件迫使冲激响应双边](/wiki/basics/signal-processing/paper-09-34/)　·　[因果条件下两个极点都要保留](/wiki/basics/signal-processing/paper-09-35/)　·　**既非因果又不稳定的收敛域**

## 解题过程

**本问**　既非因果又不稳定的收敛域

给 \(H=1/[(s-2)(s+1)]\)，系统既不稳定也非因果，求 \(h\)。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　去掉因果外侧域和含虚轴的稳定条带，只剩 \(\Re s<-1\)。

**第 3 步**　两个分式都用

\[
1/(s-a)\leftrightarrow-e^{at}u(-t)
\]

 展开，分别乘原留数。

## 作答

\[
h=\tfrac13(e^{-t}-e^{2t})u(-t).
\]

 负时间有响应，且向负无穷时第一项发散，同时验证两项约束。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-35/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-37/)
