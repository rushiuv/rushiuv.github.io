{
  "title": "两个复指数的最小公周期",
  "description": "四川大学 2020 · 第一题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第5小题

信号

\[
e^{-j0.2\pi n}+e^{-j0.5\pi n}
\]

 的最小周期 \(T\) 为＿＿。

## 解题过程

求

\[
e^{-j0.2\pi n}+e^{-j0.5\pi n}
\]

 的最小周期。

**第 1 步**　检查每个非零频率分量能否同时回到初相。对单一角频率，重复条件为

\[
\omega T=2\pi m,\qquad m\in\mathbb Z
\]

在离散时间下，周期还必须是正整数。初相不影响这一条件。

**第 2 步**　第一项每拍转十分之一圈，第二项转四分之一圈。

**第 3 步**　要回到原相位，两项各自的转数都须为整数，延迟拍数同时被 10 和 4 整除。

## 作答

最小正整数为 20。负号决定旋转方向，不改变走完整圈的拍数。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-04/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-06/)
