{
  "title": "周期信号相乘为何得到系数卷积",
  "description": "北京工业大学 2021 · 822 信号与系统 · 分析计算证明题 · 第 23 题（15 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析计算证明题 · 第 23 题（15 分）

设两个周期信号 \(x(t)\) 和 \(y(t)\) 的周期均为 \(T\)，傅里叶级数系数分别为 \(X_k\) 和 \(Y_k\)。证明乘积 \(z(t)=x(t)y(t)\) 的傅里叶级数系数为两组系数的卷积和。

\[
Z_k=\sum_{q=-\infty}^{\infty}Y_q X_{k-q}
\]

## 解题过程

**第 1 步**　令基波角频率为 \(\omega_0=2\pi/T\)。两信号平移一个周期均不变，故乘积也以 \(T\) 为周期。按定义写出系数。

\[
Z_k=\frac1T\int_0^T x(t)y(t)e^{-jk\omega_0t}\,dt
\]

**第 2 步**　只展开第二个信号，保留第一个信号以便认出系数。

\[
y(t)=\sum_{q=-\infty}^{\infty}Y_q e^{jq\omega_0t}
\]

**第 3 步**　代入并合并两个指数。对通常的平方可积周期信号，可先用有限部分和再取均方极限。

\[
Z_k=\sum_qY_q\left[\frac1T\int_0^T x(t)e^{-j(k-q)\omega_0t}dt\right]
\]

## 作答

方括号内正是第 \(k-q\) 个系数，故命题成立。

\[
Z_k=\sum_qY_qX_{k-q}=(X*Y)_k
\]

---

[← 上一题](/wiki/basics/signal-processing/paper-01-26/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-31/)
