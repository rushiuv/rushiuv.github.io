{
  "title": "矩形脉冲与指数加权冲激列卷积",
  "description": "四川大学 2020 · 第四题第4小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题

计算

\[
f(t)=[u(t)-u(t-1)]*[e^{-t}\sum_{n=0}^{\infty}\delta(t-2n)]
\]

 的拉普拉斯变换 \(F(s)\)。

## 解题过程

求

\[
[u(t)-u(t-1)]*[e^{-t}\sum_{n=0}^\infty\delta(t-2n)]
\]

 的拉普拉斯变换。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　宽一秒矩形的变换为 \((1-e^{-s})/s\)。

**第 3 步**　第 \(n\) 根冲激权重为 \(e^{-2n}\)，再乘变换核得到 \(e^{-2n(s+1)}\)。

**第 4 步**　卷积变相乘。

## 作答

\[
F(s)=\frac{1-e^{-s}}{s[1-e^{-2(s+1)}]},\quad\Re s>-1
\]

零点处矩形变换的表面奇点可去。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-24/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-26/)
