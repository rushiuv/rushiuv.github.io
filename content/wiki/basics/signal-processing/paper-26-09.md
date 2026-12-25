{
  "title": "怎样看出拉普拉斯收敛域为全平面",
  "description": "西南交通大学 2021 · 第一题第9小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第9小题

（　）的拉普拉斯变换的收敛域是全 \(S\) 平面。

**A.**

\[
\sin(\pi t)u(t)-\sin[\pi(t-2)]u(t-2)
\]

**B.** \(\delta(t)+u(t)\)

**C.** \(e^tu(-t+2)\)

**D.**

\[
\int_{-\infty}^t e^{-2\tau}\delta(\tau)d\tau
\]

## 解题过程

比较延迟两秒的正弦差、冲激加阶跃、左边指数 \(e^tu(2-t)\)、加权冲激的累积积分，选择收敛域为整个复平面的项。

**第 1 步**　正弦延迟两秒后与原信号同相，相减后只保留最初两秒。有限区间积分

\[
\int_0^2\sin(\pi t)e^{-st}dt
\]

在任何有限的复数 \(s\) 处都存在。因此化简式中看似存在的两个极点均可去。

**第 2 步**

\[
\sin(\pi t)u(t)-\sin[\pi(t-2)]u(t-2)
\]

 在 2 秒后完全抵消，有限区间积分对任意有限 \(s\) 收敛。

**第 3 步**　另三项分别含右边阶跃、无限左尾、右边阶跃。

## 作答

选 A。变换

\[
\pi(1-e^{-2s})/(s^2+\pi^2)
\]

 在 \(\pm j\pi\) 处的表面奇点可去。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-08/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-10/)
