{
  "title": "周期信号相加的共同周期",
  "description": "广州大学 2021 · 第一题第3小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第3小题

两个周期信号之和一定是周期信号。

## 解题过程

两个连续时间周期信号相加一定周期重复吗？

**第 1 步**　取两角频率为 1 和无理数 \(\sqrt2\)。若存在共同周期，就应同时满足

\[
T=2m\pi,\qquad \sqrt2T=2n\pi
\]

相除得到无理数等于整数比，构成矛盾。

**第 2 步**　考察 \(\sin t+\sin(\pi t)\)。

**第 3 步**　若有共同周期 \(T>0\)，两个不同频率的分量都须转整圈，即

\[
T=2\pi m=2n
\]

**第 4 步**　这要求 \(\pi=n/m\)，不可能。

## 作答

错误。周期之比为有理数时才可以用整倍数构造共同周期，不能对无理比机械求最小公倍数。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-02/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-04/)
