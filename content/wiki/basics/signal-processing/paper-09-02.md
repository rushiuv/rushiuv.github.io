{
  "title": "采样后频谱一定连续吗",
  "description": "广州大学 2021 · 第一题第2小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第2小题

满足抽样定理条件下，时域抽样信号的频谱是周期连续谱。

## 解题过程

在满足采样定理时，抽样信号的频谱是否为周期连续谱？

**第 1 步**　冲激串采样时，相邻频谱副本的间距是 \(2\pi/T_s\)。满足带限采样条件保证副本不发生混叠，副本是否连续仍取决于原谱的类型。

**第 2 步**　周期冲激列乘原信号，使原谱按 \(\omega_s\) 复制。

**第 3 步**　若原谱为普通连续带限函数，副本不重叠且保持连续。

**第 4 步**

\[
X_s=\frac1T\sum_m X(j(\omega-m\omega_s)).
\]

## 作答

按普通连续谱前提判对。若输入是单频余弦，原谱为一对冲激，满足采样率条件仍得到周期线谱，故不能脱离前提。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-01/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-03/)
