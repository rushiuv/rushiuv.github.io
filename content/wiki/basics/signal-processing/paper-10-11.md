{
  "title": "系统实现为什么优先用积分器",
  "description": "国防科技大学 2021 · 第一题第11小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第11小题

在系统框图构成中，通常不会在框图中出现的基本运算单元是（　）。

**A.** 加法器

**B.** 乘法器

**C.** 微分器

**D.** 积分器

## 解题过程

加法器、乘法器、理想微分器和积分器，哪一种通常避免用作连续系统实现的基本模块？

**第 1 步**　令输入为有效信号叠加一项幅度为 \(\varepsilon\) 的高频干扰。

\[
\frac d{dt}[x(t)+\varepsilon\sin(\Omega t)]=x'(t)+\varepsilon\Omega\cos(\Omega t)
\]

比较干扰前后的系数，增益随频率无界增长。

**第 2 步**　微分把频谱乘 \(j\omega\)。

**第 3 步**　噪声即使幅度很小，只要频率足够高，微分后也可能盖过目标信号。

**第 4 步**

\[
\frac{d}{dt}\sin(\omega t)=\omega\cos(\omega t)
\]

## 作答

选 C。常将高阶方程改写为积分链和反馈，避免直接理想微分。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-10/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-12/)
