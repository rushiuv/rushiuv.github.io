{
  "title": "两个余弦相加的最小周期",
  "description": "华南理工大学 2021 · 第一题第2小题 · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第一题第2小题

已知离散信号

\[
x(n)=\cos\frac95\pi n+\cos\frac34\pi n
\]

判断该信号是否为周期信号，若为周期信号，写出其基波周期，并判断 \(x(n)\) 是功率信号还是能量信号。

**本题各问**　[两个离散余弦能否同时重复](/wiki/basics/signal-processing/paper-13-02/)　·　**两个余弦相加的最小周期**　·　[周期余弦和属于能量还是功率信号](/wiki/basics/signal-processing/paper-13-02c/)

## 解题过程

**本问**　两个余弦相加的最小周期

求

\[
\cos(9\pi n/5)+\cos(3\pi n/4)
\]

 的基本周期。

**第 1 步**　检查每个非零频率分量能否同时回到初相。对单一角频率，重复条件为

\[
\omega T=2\pi m,\qquad m\in\mathbb Z
\]

在离散时间下，周期还必须是正整数。初相不影响这一条件。

**第 2 步**　约分后的每拍周数为 \(9/10\) 与 \(3/8\)。

**第 3 步**　第一项每十拍重复，第二项每八拍重复，正负两组频率没有重合，不存在相消导致的周期缩短。

**第 4 步**

\[
N=\mathrm{lcm}(10,8)=40
\]

## 作答

四十拍内第一项转三十六周，第二项转十五周，因此返回原相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-02/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-02c/)
