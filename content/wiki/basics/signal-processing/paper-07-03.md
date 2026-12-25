{
  "title": "延时指数的起点",
  "description": "福州大学 2021 · 第一题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第3小题

求拉普拉斯逆变换

\[
\mathcal L^{-1}[\frac{e^{-(s+\alpha)T}}{s+\alpha}]
\]

## 解题过程

按单边变换求

\[
e^{-(s+\alpha)T}/(s+\alpha)
\]

 的拉普拉斯逆变换，\(T\ge0\)。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　把分子拆成延时算子 \(e^{-sT}\) 和常数 \(e^{-\alpha T}\)。

**第 3 步**　前者将原右边指数整体右移，后者调整开启时的幅值。

**第 4 步**

\[
x(t)=e^{-\alpha T}e^{-\alpha(t-T)}u(t-T)
\]

## 作答

化简为 \(e^{-\alpha t}u(t-T)\)。开启时的右极限为 \(e^{-\alpha T}\)，没有重新从一出发。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-02/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-04/)
