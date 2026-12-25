{
  "title": "半轴积分的抽取范围",
  "description": "陆军工程大学 2021 · 第一题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第1小题

计算下式（　）。

\[
\int_0^\infty\sin(\tfrac\pi2 t)[\delta(t-1)+\delta(t+1)]dt
\]

**A.** 1

**B.** 2

**C.** 0

**D.** −1

## 解题过程

从零到无穷积分

\[
\sin(\pi t/2)[\delta(t-1)+\delta(t+1)]
\]

求值。

**第 1 步**　分别解两个冲激的落点，得到 \(1\) 与 \(-1\)。后者在积分区间外，前者只需代入正弦。

\[
\sin(\pi\cdot1/2)=1
\]

没有冲激落在端点，无需考虑半面积。

**第 2 步**　两个冲激在正一和负一，积分下限为零，只有前者入窗。

**第 3 步**　该冲激权重为一，抽取的正弦值是 \(\sin(\pi/2)\)。

## 作答

选 A，结果一。若改为全轴积分，两项才会因奇对称抵消。

---

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-02/)
