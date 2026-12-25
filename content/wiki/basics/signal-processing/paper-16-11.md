{
  "title": "包含零拍的左边指数",
  "description": "南昌大学 2021 · 第一题第11小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第11小题

已知

\[
x(n)=(\frac12)^nu(-n)
\]

则 \(x(n)\) 的 \(z\) 变换和收敛域为＿＿。

## 解题过程

求 \((1/2)^nu[-n]\) 的双边 Z 变换与收敛域。

**第 1 步**　令 \(m=-n\)，新下标从零开始而非从一开始。

\[
X(z)=\sum_{m=0}^\infty(2z)^m=\frac1{1-2z}
\]

常数项 1 正是零拍样值。

**第 2 步**　令 \(m=-n\)，原来向负无穷求和转为从零向正方向求和，公比变成 \(2z\)。

**第 3 步**

\[
X(z)=\sum_{m=0}^\infty(2z)^m=\frac1{1-2z}
\]

## 作答

收敛域 \(|z|<1/2\)。零点代入得到一，表明零号样点包含在内，与 \(u[-n-1]\) 有区别。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-10/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-12/)
