{
  "title": "三角形自卷积为何带拐点",
  "description": "清华大学 2022 · 第一题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第1小题

已知 \(x(t)\) 的波形如下，则 \(x(t)*x(t)\) 的波形为（　）。

**A.** 三角形，见图 A

**B.** 中心尖、两侧向上弯曲，见图 B

**C.** 两端平缓、中间圆滑，见图 C

**D.** 向下弯曲的单拱形，见图 D

![题图](/images/signal819/diagrams/18-01.svg)

## 解题过程

对称三角脉冲与自身卷积，结果是尖顶、光滑钟形还是抛物线拱形？

**第 1 步**　将对称三角形写成两个等宽矩形的卷积，自卷积就相当于四个矩形依次卷积。每增加一次矩形卷积就多一次滑动积分。故各段至多三次，最外段从零按距离的三次方上升，不能保留原尖角。

**第 2 步**　横纵归一化取 \(x=(1-|t|)_+\)。

**第 3 步**　折点斜率变化给

\[
x''=\delta(t+1)-2\delta(t)+\delta(t-1)
\]

所以

\[
y''=x(t+1)-2x(t)+x(t-1)
\]

**第 4 步**　零至一段为 \(3t-2\)，曲率在三分之二处变号。

## 作答

选 C。中心圆滑，左右各有拐点，两端平滑回到零。单一抛物线的二阶导数不变号。

---

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-02/)
