{
  "title": "正弦平方的周期为何减半",
  "description": "西安理工大学 2020 · 第1题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第1题(1)

求信号 \(f(t)=[5\sin(8t)]^2\) 的周期。

## 解题过程

求 \([5\sin(8t)]^2\) 的基本周期。

**第 1 步**　检查每个非零频率分量能否同时回到初相。对单一角频率，重复条件为

\[
\omega T=2\pi m,\qquad m\in\mathbb Z
\]

在离散时间下，周期还必须是正整数。初相不影响这一条件。

**第 2 步**　正弦经过半周期会反号，平方后正负半波重合。

**第 3 步**　利用降幂公式写为

\[
f(t)=\frac{25}2(1-\cos16t)
\]

直流项不影响周期，剩余的单一余弦角频率为 16。

## 作答

最小正周期为 \(2\pi/16=\pi/8\)。将原正弦周期直接照搬会多算一倍。

---

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-02/)
