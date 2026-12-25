{
  "title": "负时间单边序列的傅里叶变换",
  "description": "四川大学 2020 · 第四题第6小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第6小题

计算

\[
f(n)=(1/3)^{|n|}u(-n-2)
\]

 的离散傅里叶变换 \(F(e^{j\omega})\)。

## 解题过程

求 \((1/3)^{|n|}u[-n-2]\) 的 DTFT。

**第 1 步**　用离散时间变换的定义把每个样值变成一项复指数。

\[
X(e^{j\omega})=\sum_{n=-\infty}^{\infty}x[n]e^{-j\omega n}
\]

频率只需检查一个完整的 \(2\pi\) 区间，所有整数拍的复指数都在这个位移下保持不变。

**第 2 步**　有效样本都满足 \(n\le-2\)。

**第 3 步**　令 \(m=-n\)，便从 \(m=2\) 开始，频域指数变为正号。

**第 4 步**　公比 \(q=e^{j\omega}/3\) 的模恒小于 1。

## 作答

\[
F=\frac{q^2}{1-q}=\frac{e^{2j\omega}}{3(3-e^{j\omega})}
\]

令频率为零得到样值总和 \(1/6\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-26/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-28/)
