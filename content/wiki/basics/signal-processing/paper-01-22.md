{
  "title": "左边指数序列的离散时间傅里叶变换",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 20 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 20 题（3 分）

某信号序列如下，其中 \(a\) 是实数。求其离散时间傅里叶变换（DTFT）。

\[
x(n)=-a^n u(-n-1)
\]

## 解题过程

**第 1 步**　负指数要求 \(a\ne0\)。按序列的支撑范围写出变换。

\[
X(e^{j\omega})=-\sum_{n=-\infty}^{-1}a^n e^{-j\omega n}
\]

**第 2 步**　令 \(m=-n\)，化成从 1 开始的等比级数。

\[
X(e^{j\omega})=-\sum_{m=1}^\infty(e^{j\omega}/a)^m
\]

**第 3 步**　公比的模为 \(1/|a|\)，小于 1 时才收敛。代入求和公式。

\[
-\frac{e^{j\omega}/a}{1-e^{j\omega}/a}=\frac1{1-ae^{-j\omega}}
\]

## 作答

当 \(|a|>1\) 时填上式。当 \(0<|a|\le1\) 时级数项不趋于零，通常意义下的 DTFT 不存在。取零时原序列本身无定义。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-21/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-23/)
