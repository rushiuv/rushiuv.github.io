{
  "title": "离散卷积必须标明零拍",
  "description": "陆军工程大学 2021 · 第一题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第6小题

若序列

\[
x_1(n)=\{2,\underset{\uparrow}0,1,1\}
\]

\[
x_2(n)=\delta(n+1)+2\delta(n-1)
\]

则 \(x_1(n)*x_2(n)=\)（　）。

**A.**

\[
\{2,0,\underset{\uparrow}5,1,2,2\}
\]

**B.**

\[
\{\underset{\uparrow}2,0,5,1,2,2\}
\]

**C.**

\[
\{2,5,\underset{\uparrow}0,1,2,2\}
\]

**D.**

\[
\{2,\underset{\uparrow}0,5,1,2,2\}
\]

## 解题过程

序列 \(x_1\) 从负一拍起为 \(2,0,1,1\)，与

\[
\delta[n+1]+2\delta[n-1]
\]

 卷积。求值并定位原点。

**第 1 步**　根据卷积的移位性质，先分别写出每一条支路。

\[
y[n]=x_1[n+1]+2x_1[n-1]
\]

第一条从负二拍开始，第二条从零拍开始。相加时按相同下标对齐，不能按书写顺序直接相加。

**第 2 步**　第一项使原序列提前一拍，第二项使其延迟一拍再加倍。

**第 3 步**

\[
y[n]=x_1[n+1]+2x_1[n-1].
\]

 合并后从负二拍到三拍为 \(2,0,5,1,2,2\)。

## 作答

选 A，零拍是第三个数五。所有值之和十二，符合两输入和之积。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-05/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-07/)
