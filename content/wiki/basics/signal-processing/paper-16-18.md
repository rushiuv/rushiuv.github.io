{
  "title": "总传函恒定是否保证子系统稳定",
  "description": "南昌大学 2021 · 第15题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第15题(2)

系统如图所示，已知

\[
H(s)=\frac{Y(s)}{E(s)}=2
\]

\(H_1(s)=\frac1{s+3}\)。

（1）求子系统 \(H_2(s)\)。（2）使 \(H_2(s)\) 稳定，求 \(k\) 的范围。

![题图](/images/signal819/diagrams/16-17.svg)

**本题各问**　[已知闭环增益反求反馈支路](/wiki/basics/signal-processing/paper-16-17/)　·　**总传函恒定是否保证子系统稳定**

## 解题过程

**本问**　总传函恒定是否保证子系统稳定

正反馈系统总增益二，反馈子系统

\[
H_2=(s+3+k)/[2(s+3-k)]
\]

按因果实现求稳定范围。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　子系统的极点是 \(k-3\)，因此其自然模态为 \(e^{(k-3)t}\)。

**第 3 步**　要使冲激响应尾部绝对可积，极点实部须严格为负。

**第 4 步**

\[
k<3
\]

## 作答

\(k=0\) 时极零相消为常数也在范围内。总传函的代数消去不能保证内部每个支路均稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-17/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-19/)
