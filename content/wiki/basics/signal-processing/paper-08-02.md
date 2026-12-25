{
  "title": "离散余弦的最小整数周期",
  "description": "广东工业大学 2021 · 第一题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第2小题

序列

\[
f(k)=\cos(\frac{4\pi}5k+\frac\pi5)
\]

 的周期为＿＿。

## 解题过程

求 \(\cos(4\pi k/5+\pi/5)\) 的基本周期。

**第 1 步**　检查每个非零频率分量能否同时回到初相。对单一角频率，重复条件为

\[
\omega T=2\pi m,\qquad m\in\mathbb Z
\]

在离散时间下，周期还必须是正整数。初相不影响这一条件。

**第 2 步**　离散时间只能平移整数拍。

**第 3 步**　相位增量需要走完整数圈，故 \(4\pi N/5=2\pi m\)，也就是 \(2N=5m\)。

**第 4 步**　因 2 与 5 互素，首个可行正整数 \(m\) 是 2。

## 作答

最小周期为 5。连续角度走一圈只需 2.5 拍，但不能在离散序列中平移半拍。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-01/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-03/)
