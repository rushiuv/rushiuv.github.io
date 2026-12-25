{
  "title": "由输出反推一阶系统输入",
  "description": "昆明理工大学 2021 · 第一题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第6小题

有一因果时不变系统，其频率响应

\[
H(j\omega)=\frac1{j\omega+2}
\]

对于某一输入 \(x(t)\) 所得输出为

\[
y(t)=e^{-2t}u(t)-e^{-3t}u(t)
\]

则该输入 \(x(t)\) 为（　）。

**A.** \(-e^{-3t}u(t)\)

**B.** \(e^{-3t}u(t)\)

**C.** \(-e^{3t}u(t)\)

**D.** \(e^{3t}u(t)\)

## 解题过程

已知

\[
H(j\omega)=1/(j\omega+2)
\]

输出为

\[
(e^{-2t}-e^{-3t})u(t)
\]

求输入。

**第 1 步**　先分别变换两个指数，再通分。

\[
Y=\frac1{j\omega+2}-\frac1{j\omega+3}=\frac1{(j\omega+2)(j\omega+3)}
\]

除以系统函数后消去第一项因子。

**第 2 步**　两项右边指数各自变换，得到

\[
Y=1/(j\omega+2)-1/(j\omega+3)
\]

**第 3 步**　通分时分子恰为 1，用输出除以系统响应便约去第一个因子。

## 作答

选 B，

\[
X=\frac1{j\omega+3},\qquad x(t)=e^{-3t}u(t)
\]

两指数在起点相消，没有额外冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-05/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-07/)
