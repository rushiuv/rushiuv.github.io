{
  "title": "带原点标记的有限序列卷积",
  "description": "南京大学 2021 · 第一题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第5小题

已知序列

\[
x(n)=\{1,2,\underline3,1\}
\]

\[
h(n)=\{1,\underline2,1,2\}
\]

并且 \(y(n)=x(n)*h(n)\)，则 \(y(1)=\)＿＿。

## 解题过程

\(x[-2],\ldots,x[1]\) 依次为 1、2、3、1，\(h[-1],\ldots,h[2]\) 依次为 1、2、1、2。求卷积 \(y[1]\)。

**第 1 步**　在输出下标 1 处，要求 \(-1\le1-k\le2\)，再与输入支撑取交集，只剩 \(k=-1,0,1\)。

\[
y[1]=x[-1]h[2]+x[0]h[1]+x[1]h[0]
\]

**第 2 步**　索引之和必须为 1。

**第 3 步**　由于 \(h[3]=0\)，只剩三对非零乘积，分别是 \(x[-1]h[2]\)、\(x[0]h[1]\) 和 \(x[1]h[0]\)。

## 作答

\[
y[1]=2\times2+3\times1+1\times2=9
\]

输出从 −3 拍开始，所求是排列中的第五项。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-06/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-08/)
