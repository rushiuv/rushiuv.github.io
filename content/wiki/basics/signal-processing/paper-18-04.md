{
  "title": "非周期加周期能否反而周期",
  "description": "清华大学 2022 · 第一题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第4小题

一个非周期信号加上一个周期信号一定得非周期信号（　）。

**A.** 正确

**B.** 错误

## 解题过程

判断非周期信号加周期信号的和一定非周期。

**第 1 步**　这是全称命题。若能使非周期信号中的一项被新增周期信号完全抵消，剩余项就可能单独具有周期。

\[
[\sin t+\sin(\pi t)]+[-\sin(\pi t)]=\sin t
\]

**第 2 步**　取 \(x=\sin t+\sin(\pi t)\)，两个角频率之比为无理数，和没有共同周期。

**第 3 步**　再加周期信号 \(-\sin(\pi t)\)，第二项恰好相消。

## 作答

选 B，断言错误。剩下的 \(\sin t\) 以 \(2\pi\) 为周期，已构成反例。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-03/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-05/)
