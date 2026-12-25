{
  "title": "冲激和挑出哪个下标",
  "description": "武汉理工大学 2021 · 第一题第5小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第5小题

已知

\[
f(k)=\sum_{m=0}^{\infty}(-1)^k\delta(k-m)
\]

则其 z 变换 \(F(z)=\) ＿＿。

## 解题过程

求

\[
\sum_{m=0}^\infty(-1)^k\delta[k-m]
\]

 的 Z 变换。

**第 1 步**　求和下标 \(m\) 只能取非负整数，冲激要求 \(m=k\)。当 \(k<0\) 时无项可取，当 \(k\ge0\) 时只有一项，因而得到 \((-1)^ku[k]\)。

**第 2 步**　负下标没有冲激匹配。

**第 3 步**　非负下标只剩 \(m=k\) 一项，可把乘数写成 \((-1)^m\)，故原序列为 \((-1)^ku[k]\)。

**第 4 步**

\[
F(z)=\sum_{k=0}^\infty(-z^{-1})^k=\frac1{1+z^{-1}}
\]

## 作答

收敛域为 \(|z|>1\)。负一处的极点对应不衰减的正负交替。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-04/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-06/)
