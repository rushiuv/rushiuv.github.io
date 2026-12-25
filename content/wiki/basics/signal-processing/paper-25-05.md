{
  "title": "无限累加器的单位样值响应",
  "description": "西北工业大学 2020 · 第一题第5小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第5小题

已知

\[
y(k)=\sum_{i=0}^{+\infty}f(k-i)
\]

求单位序列响应。

## 解题过程

\[
y[k]=\sum_{i=0}^{\infty}f[k-i]
\]

求单位样值响应。

**第 1 步**　代入 \(f[k]=\delta[k]\)。当 \(k<0\) 时没有任何非负的 \(i\) 使 \(k-i=0\)。当 \(k\ge0\) 时恰有一项为 1，故响应从零拍开始保持 1。

**第 2 步**　令输入为 \(\delta[k]\)。

**第 3 步**　只有下标 \(k-i=0\) 的一项能贡献一，且 \(i\) 必须非负，故只有 \(k\ge0\) 时才能选到这一项。

**第 4 步**

\[
h[k]=u[k]
\]

## 作答

单位脉冲被永久累计，尾部没有衰减，故该累加器对持续常输入将无界增长。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-04/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-06/)
