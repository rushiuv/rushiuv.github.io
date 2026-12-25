{
  "title": "离散稳定性用积分还是求和",
  "description": "海南大学 2021 · 第二题第4小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第4小题

若某离散 LTI 是稳定的，则

\[
\int_{-\infty}^\infty |h(t)|dt<\infty
\]

 是稳定的充要条件。

## 解题过程

能否用连续积分

\[
\int|h(t)|dt<\infty
\]

 判断离散 LTI 系统的有界输入有界输出稳定性？

**第 1 步**　先区分连续时间和整数下标。离散卷积的绝对值上界来自求和。

\[
|y[n]|\le\sup_k|x[k]|\sum_m|h[m]|
\]

对整数样值不能直接使用连续时间积分。

**第 2 步**　离散输出是逐拍加权和。

**第 3 步**　若输入幅值不超过 \(M\)，由三角不等式，输出不超过 \(M\sum_n|h[n]|\)。

**第 4 步**　反过来可以选择有界输入抵消各项相位，使某一时刻的输出达到绝对和。

## 作答

原判据不适用。离散系统的充要条件为

\[
\sum_{n=-\infty}^{\infty}|h[n]|<\infty
\]

---

[← 上一问](/wiki/basics/signal-processing/paper-11-08/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-10/)
