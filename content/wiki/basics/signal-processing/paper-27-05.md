{
  "title": "冲激积分何时才是一",
  "description": "长安大学 2021 · 第一题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第5小题

以下等式不成立的是（　）。

**A.**

\[
\int_{-\infty}^t f(\tau)d\tau=f(t)*\varepsilon(t)
\]

**B.**

\[
\int_{-\infty}^t\delta(\tau)d\tau=1
\]

**C.**

\[
f_1(t-t_0)*f_2(t+t_0)=f_1(t)*f_2(t)
\]

**D.**

\[
\delta(t)*f(t)*\delta(t)=f(t)
\]

## 解题过程

比较积分等于阶跃卷积、冲激累积恒一、反向等量移位的卷积不变、两次单位冲激卷积恒等，哪项错误？

**第 1 步**　检查积分上限与冲激位置的关系。

\[
\int_{-\infty}^t\delta(\tau)d\tau=u(t)
\]

在负时刻积分窗未包含零点，结果为零，故“恒为一”存在反例。

**第 2 步**　积分从负无穷到当前时刻，尚未越过原点时仍为零。

**第 3 步**

\[
\int_{-\infty}^t\delta(v)dv=u(t).
\]

 其他三式分别由累积、时移相加和卷积单位元得到。

## 作答

选 B。只有积分窗已包含原点时才能取一，不能对所有时刻写成常数。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-04/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-06/)
