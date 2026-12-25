{
  "title": "数字频率只看整圈余量",
  "description": "东北大学 2020 · 第一题第2小题 · 基本概念题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 基本概念题 · 第一题第2小题

计算

\[
x(n)=e^{j2\pi n}+e^{j3\pi n}
\]

 的周期为＿＿。

## 解题过程

求

\[
x[n]=e^{j2\pi n}+e^{j3\pi n}
\]

 的最小正周期。

**第 1 步**　检查每个非零频率分量能否同时回到初相。对单一角频率，重复条件为

\[
\omega T=2\pi m,\qquad m\in\mathbb Z
\]

在离散时间下，周期还必须是正整数。初相不影响这一条件。

**第 2 步**　整数拍上旋转整圈回到原处，所以第一项恒为一，第二项去掉整圈后只留下半圈。

**第 3 步**

\[
x[n]=1+(-1)^n.
\]

 偶数拍取二，奇数拍取零。

## 作答

周期为二。一拍不能重复，故这也是最小正周期。不能用连续信号的周期分数直接作答。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-01/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-03/)
