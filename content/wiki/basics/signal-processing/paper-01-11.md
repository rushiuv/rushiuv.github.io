{
  "title": "固定时钟采样是否线性",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 11 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 11 题（3 分）

由于数学上将采样操作描述成信号与单位梳状函数序列相乘的过程，故采样是一种______运算。

## 解题过程

**第 1 步**　固定采样间隔，写出梳状函数和采样算子。

\[
p(t)=\sum_{k\in\mathbb Z}\delta(t-kT)
\]

\[
S[x](t)=x(t)p(t)
\]

**第 2 步**　任取输入和两个常数，代入并展开。

\[
S[ax_1+bx_2]=(ax_1+bx_2)p
\]

\[
=aS[x_1]+bS[x_2]
\]

**第 3 步**　叠加性和齐次性同时成立。输入平移时，采样时钟未必随之平移，不能据此再填“时不变”。

## 作答

填“线性”。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-10/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-12/)
