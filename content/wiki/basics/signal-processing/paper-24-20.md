{
  "title": "延迟指数中的常数因子",
  "description": "西安邮电大学 2021 · 第二题第9小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第9小题

单边拉普拉斯变换为

\[
F(s)=\frac{e^{-(s+2)}}{s+2}
\]

 的原函数为（　）。

**A.**

\[
e^{-2t}\varepsilon(t-2)
\]

**B.**

\[
e^{-2(t-1)}\varepsilon(t-1)
\]

**C.**

\[
e^{-2t}\varepsilon(t-1)
\]

**D.**

\[
e^{-2(t-2)}\varepsilon(t-2)
\]

## 解题过程

求 \(e^{-(s+2)}/(s+2)\) 的单边拉氏逆变换。

**第 1 步**　拆开迟延和常数幅度。

\[
\frac{e^{-(s+2)}}{s+2}=e^{-2}e^{-s}\frac1{s+2}
\]

将 \(t\) 换成 \(t-1\) 后，指数里多出的 \(e^2\) 与外部的 \(e^{-2}\) 抵消。

**第 2 步**　拆成 \(e^{-2}e^{-s}/(s+2)\)，其中 \(e^{-s}\) 将 \(e^{-2t}u(t)\) 整体延迟一秒。

**第 3 步**　再乘常数 \(e^{-2}\)，刚好抵消延迟带来的指数倍率。

## 作答

选 C，

\[
f=e^{-2t}u(t-1).
\]

 刚开启时取 \(e^{-2}\)，不是一。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-19/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-21/)
