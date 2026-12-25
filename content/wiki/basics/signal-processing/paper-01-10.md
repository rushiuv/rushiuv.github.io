{
  "title": "时间反折让收敛环内外互换",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 10 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 10 题（2 分）

从下列四个备选答案中选出正确答案。

设序列 \(x_1(n)\) 和 \(x_2(n)=x_1(-n)\) 的 Z 变换分别为 \(X_1(z)\) 和 \(X_2(z)\)，则______。

**A.** \(X_2(z)=X_1(z)\)

**B.** \(X_2(1/z)=X_1(z)\)

**C.** \(X_2(z)=X_1(1/z)\)

**D.** \(X_2(1/z)=X_1(1/z)\)

## 解题过程

**第 1 步**　把时间反折关系代入双边 Z 变换。

\[
X_2(z)=\sum_{n=-\infty}^{\infty}x_1(-n)z^{-n}
\]

**第 2 步**　令 \(m=-n\)，重排求和次序。

\[
X_2(z)=\sum_m x_1(m)z^m
\]

\[
=\sum_m x_1(m)(1/z)^{-m}=X_1(1/z)
\]

这就是 C。若原收敛半径在 \(r\) 与 \(R\) 之间，反折后半径在 \(1/R\) 与 \(1/r\) 之间。

**第 3 步**　在上式中把 \(z\) 换成其倒数，得到 B。A 和 D 则要求一般序列反折后变换不变，取延迟一个样点的单位样值就能否定。

## 作答

答案册列 C。按原卷印出的选项，B 与 C 等价，作为单选题没有唯一答案。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-09/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-11/)
