{
  "title": "复指数为什么是线性时不变系统的特征函数",
  "description": "昆明理工大学 2021 · 第一题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第2小题

基本信号 \(e^{j\omega t}\) 作用于系统，系统的零状态响应 \(Y(t)=\)（　）。

**A.**

\[
e^{j\omega t}H(j\omega)
\]

**B.**

\[
e^{j\omega t}*H(j\omega)
\]

**C.** \(e^{j\omega t}h(t)\)

**D.** \(e^{j\omega t}\)

## 解题过程

输入为 \(e^{j\omega t}\)，系统频率响应存在，求零状态输出。

**第 1 步**　直接将复指数代入卷积。

\[
y(t)=\int h(\tau)e^{j\omega(t-\tau)}d\tau
\]

\[
=e^{j\omega t}\int h(\tau)e^{-j\omega\tau}d\tau
\]

后一积分只取决于频率，输出的角频率不变。

**第 2 步**　在卷积中输入被延迟 \(\tau\) 后只多出因子 \(e^{-j\omega\tau}\)。

**第 3 步**　提取与积分变量无关的原信号，余下积分就是冲激响应的傅里叶变换。

## 作答

选 A，

\[
y(t)=H(j\omega)e^{j\omega t}
\]

单个频率不被搬移，系统只改变幅度和相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-01/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-03/)
