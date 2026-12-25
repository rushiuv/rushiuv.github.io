{
  "title": "加权绝对和对应哪个收敛圆",
  "description": "电子科技大学 2021 · 第一题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第5小题

某离散时间线性时不变系统函数 \(H(z)\) 的零极点图如图所示，其中“○”表示零点，“×”表示极点，且已知

\[
\sum_{n=-\infty}^{\infty}|h(n)(1/2)^n|<\infty
\]

则该系统满足（　）。

**A.** 非因果、稳定

**B.** 因果、稳定

**C.** 因果、不稳定

**D.** 非因果、不稳定

![题图](/images/signal819/diagrams/05-05.svg)

## 解题过程

极点在 −3 和 1.5，零点在 0.5，已知 \(\sum_n|h[n](1/2)^n|\) 有限。判断因果性与稳定性。

**第 1 步**　将加权绝对和与 Z 变换收敛条件逐项比较。

\[
|z|^{-n}=(1/2)^n\quad\Rightarrow\quad |z|=2
\]

两个极点的半径是 1.5 和 3。三种候选区域中只有中间的圆环包含半径 2，既不含单位圆，也不含无穷远。

**第 2 步**　双边 Z 变换使用 \(z^{-n}\)，故条件说明半径 2 的圆在收敛域内。

**第 3 步**　由两条极点圆限定，唯一可能为

\[
1.5<|z|<3
\]

它既不包含无穷远，也不包含单位圆。

## 作答

选 D。冲激响应为双边序列，所以非因果。单位圆不在收敛域内，所以不满足有界输入有界输出稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-04/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-06/)
