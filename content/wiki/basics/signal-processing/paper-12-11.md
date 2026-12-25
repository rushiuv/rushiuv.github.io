{
  "title": "两个数字正弦的共同周期",
  "description": "华北电力大学 2021 · 第二题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第1小题

信号

\[
x(n)=2\cos(\frac{2\pi}5n)+\sin(\frac\pi6n)
\]

 的周期是＿＿。

## 解题过程

求

\[
2\cos(2\pi n/5)+\sin(\pi n/6)
\]

 的基本周期。

**第 1 步**　检查每个非零频率分量能否同时回到初相。对单一角频率，重复条件为

\[
\omega T=2\pi m,\qquad m\in\mathbb Z
\]

在离散时间下，周期还必须是正整数。初相不影响这一条件。

**第 2 步**　每拍相位分别前进五分之一圈、十二分之一圈。

**第 3 步**　两者频率不同且不存在相消，重合时必须同时回到整圈，故周期应为五和十二的共同倍数。

## 作答

最小正周期为 60 拍。幅度系数二不参与周期运算。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-10/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-12/)
