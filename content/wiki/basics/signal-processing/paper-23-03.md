{
  "title": "正弦只保留一个正半波的拉普拉斯变换",
  "description": "西安理工大学 2020 · 第1题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第1题(3)

已知

\[
f(t)=\sin(\pi t)[\varepsilon(t)-\varepsilon(t-1)]
\]

求对应于 \(f(t)\) 的 \(F(s)\)。

## 解题过程

求

\[
\sin(\pi t)[u(t)-u(t-1)]
\]

 的拉普拉斯变换。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　后一段满足

\[
\sin\pi t=-\sin[\pi(t-1)]
\]

原式的减号因此变成加号。

**第 3 步**　未延迟的右边正弦对应 \(\pi/(s^2+\pi^2)\)，副本延迟一秒再乘 \(e^{-s}\)。

## 作答

\[
F(s)=\frac{\pi(1+e^{-s})}{s^2+\pi^2}
\]

信号有限长，表面极点均可去。取 \(s=0\) 得面积 \(2/\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-02/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-04/)
