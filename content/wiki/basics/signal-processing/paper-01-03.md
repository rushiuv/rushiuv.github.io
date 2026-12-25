{
  "title": "含冲激导数的卷积",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 3 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 3 题（2 分）

从下列四个备选答案中选出正确答案。

已知信号如下，求两者的卷积。

\[
x_1(t)=\sin t\,u(t)
\]

\[
x_2(t)=\delta'(t)+u(t)
\]

\[
x_1(t)*x_2(t)=\underline{\qquad}
\]

**A.** \(\delta(t)\)

**B.** \(\sin t\,\delta(t)\)

**C.** \(u(t)\)

**D.** \(\cos t\,u(t)\)

## 解题过程

**第 1 步**　利用卷积分配律，把冲激导数项和阶跃项拆开。

\[
y=x_1*\delta'+x_1*u
\]

**第 2 步**　与冲激导数卷积等于求导。用乘积法则，注意零点处正弦为零。

\[
x_1*\delta'=\cos t\,u(t)+\sin(0)\delta(t)
\]

\[
=\cos t\,u(t)
\]

**第 3 步**　与阶跃卷积等于从负无穷累积到当前时刻。输入在负时间为零。

\[
x_1*u=u(t)\int_0^t\sin\tau\,d\tau
\]

\[
=(1-\cos t)u(t)
\]

**第 4 步**　两项相加，余弦抵消。D 只算了第一项，A、B 均不能在正时间给出常数 1。

## 作答

答 C。卷积为 \(u(t)\)。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-02/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-04/)
