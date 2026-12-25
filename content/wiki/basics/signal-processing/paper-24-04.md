{
  "title": "三个离散余弦的基本周期",
  "description": "西安邮电大学 2021 · 第一题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第4小题

\[
f(k)=4\cos(\frac{2\pi}5k)+2\cos(\frac\pi2k)+3\cos(\frac{2\pi}3k)
\]

 的周期是＿＿。

## 解题过程

求

\[
4\cos(2\pi k/5)+2\cos(\pi k/2)+3\cos(2\pi k/3)
\]

 的周期。

**第 1 步**　检查每个非零频率分量能否同时回到初相。对单一角频率，重复条件为

\[
\omega T=2\pi m,\qquad m\in\mathbb Z
\]

在离散时间下，周期还必须是正整数。初相不影响这一条件。

**第 2 步**　每拍分别前进一圈的五分之一、四分之一和三分之一。

**第 3 步**　三组频率互异且无抵消，需同时转完整圈，故周期取五、四、三的最小公倍数。

## 作答

\[
N=60.
\]

 离散周期必须是正整数，汇编所写四分之三不能作为序列周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-03/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-05/)
