{
  "title": "二阶微分方程的零极点",
  "description": "广州大学 2021 · 第四题第2小题(1) · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第四题第2小题(1)

有一连续时间 LTI 系统，其输入 \(x(t)\) 和输出 \(y(t)\) 由下列微分方程所关联。

\[
\frac{d^2y(t)}{dt^2}-\frac{dy(t)}{dt}-2y(t)=x(t)
\]

设 \(X(s)\) 和 \(Y(s)\) 分别是 \(x(t)\) 和 \(y(t)\) 的拉普拉斯变换，\(H(s)\) 是系统单位冲激响应 \(h(t)\) 的拉普拉斯变换。

（1）求 \(H(s)\)，画出 \(H(s)\) 的零极点图。

（2）对下列每一种情况求 \(h(t)\)。① 系统是稳定的。② 系统是因果的。③ 系统既不稳定又不是因果的。

**本题各问**　**二阶微分方程的零极点**　·　[稳定条件迫使冲激响应双边](/wiki/basics/signal-processing/paper-09-34/)　·　[因果条件下两个极点都要保留](/wiki/basics/signal-processing/paper-09-35/)　·　[既非因果又不稳定的收敛域](/wiki/basics/signal-processing/paper-09-36/)

## 解题过程

**本问**　二阶微分方程的零极点

连续 LTI 系统满足 \(y''-y'-2y=x\)，求传递函数和零极点图。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　零状态变换后 \(Y(s)(s^2-s-2)=X(s)\)，分母分解并按极点拆开。

**第 3 步**

\[
H=\frac1{(s-2)(s+1)}=\frac{1/3}{s-2}-\frac{1/3}{s+1}.
\]

![解答图](/images/signal819/diagrams/ans-09-33.svg)

## 作答

实轴负一、正二各画一个叉，无有限零点。相同极点分布可对应三种收敛域，不能先删掉任一项。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-32/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-34/)
