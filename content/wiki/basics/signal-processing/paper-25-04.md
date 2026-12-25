{
  "title": "初值定理前先分出直接项",
  "description": "西北工业大学 2020 · 第一题第4小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第4小题

已知

\[
H(s)=\frac{s^3+5s^2+6s+9}{s^3+6s^2+7s+10}
\]

求 \(h(0_+)\)。

## 解题过程

\[
H=(s^3+5s^2+6s+9)/(s^3+6s^2+7s+10)
\]

求 \(h(0^+)\)。

**第 1 步**　先区分起始值和长时间极限。对没有原点冲激的普通因果响应，初值从高频极限读取。

\[
y(0^+)=\lim_{s\to+\infty}sY(s)
\]

终值则需先确认 \(sY(s)\) 的极点均在开左半平面。

**第 2 步**　分子分母同阶，先长除得到 \(H=1+G\)，其中

\[
G=(-s^2-s-1)/(s^3+6s^2+7s+10)
\]

**第 3 步**　常数一对应原点冲激，应只对严格真分式使用初值定理。

**第 4 步**

\[
h(0^+)=\lim_{s\to\infty}sG(s)=-1
\]

## 作答

这是常规部分的右极限，不给冲激本身定义有限峰值。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-03/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-05/)
