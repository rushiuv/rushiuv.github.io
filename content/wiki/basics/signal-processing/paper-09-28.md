{
  "title": "因果稳定系统的极点边界",
  "description": "广州大学 2021 · 第三题第8小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第三题第8小题

一个因果稳定的连续系统，其 \(H(s)\) 的全部极点须分布在复平面的＿＿。

**A.** 左半平面

**B.** 右半平面

**C.** 虚轴上

**D.** 虚轴或左半平面

## 解题过程

因果且稳定的连续有理系统，其极点应落在哪里？

**第 1 步**　检查每个不可约极点对应的因果模态。

\[
\int_0^\infty|e^{pt}|dt=\int_0^\infty e^{\operatorname{Re}(p)t}dt
\]

仅实部严格为负时收敛。虚轴上的极点也不满足绝对可积。

**第 2 步**　因果意味着收敛域在最右极点的右侧。

**第 3 步**　稳定要求虚轴落在收敛域内部，因此

\[
\max_i\Re p_i<0.
\]

## 作答

选 A，严格左半平面。虚轴单极点会保留不衰减的模态，不满足 BIBO 稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-27/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-29/)
