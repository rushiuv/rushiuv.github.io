{
  "title": "六拍与八拍怎样共同重复",
  "description": "西南交通大学 2021 · 第一题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第1小题

序列

\[
x[n]=2\cos[\frac\pi3n]+3\sin[\frac{3\pi}4n+\frac\pi3]
\]

 的周期为（　）。

**A.** 6

**B.** 8

**C.** 12

**D.** 24

## 解题过程

求

\[
2\cos(\pi n/3)+3\sin(3\pi n/4+\pi/3)
\]

 的基本周期。

**第 1 步**　令两个相位分别增加整圈。

\[
N_1/6\in\mathbb Z,\qquad 3N_2/8\in\mathbb Z
\]

3 与 8 互素，第二个分量不能在第 4 拍重复。两拍数取最小公倍数。

**第 2 步**　第一项每拍增加六分之一圈，第二项增加八分之三圈，最小整数周期分别为 6 和 8。

**第 3 步**　初相只影响起点，两条不同的谱线要求同时回到原相位。

## 作答

选 D。最小公倍数是 24，第一项恰转 4 圈，第二项转 9 圈。

---

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-02/)
