{
  "title": "频域余弦对应时域双冲激",
  "description": "南昌大学 2021 · 第一题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第4小题

已知

\[
F(j\omega)=2\cos(3\omega)
\]

则 \(f(t)=\)＿＿。

## 解题过程

已知

\[
F(j\omega)=2\cos(3\omega)
\]

求 \(f(t)\)。

**第 1 步**　用欧拉公式拆余弦。

\[
2\cos(3\omega)=e^{j3\omega}+e^{-j3\omega}
\]

正指数对应提前三秒，负指数对应延迟三秒，每个冲激的权重均为 1。

**第 2 步**　频域指数因子 \(e^{-j\omega t_0}\) 是时域延迟单位冲激的变换。

**第 3 步**　按欧拉公式，题给谱由正负两个指数相加，各自系数为一。

**第 4 步**

\[
f(t)=\delta(t-3)+\delta(t+3)
\]

## 作答

两冲激的总面积为二，等于 \(F(0)\)。实偶谱对应时域实偶，位置应关于零对称。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-03/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-05/)
