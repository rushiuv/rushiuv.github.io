{
  "title": "因果递推系统的稳定性",
  "description": "中国石油大学 2021 · 第一题第8小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第8小题

描述某 LTI 因果离散系统的差分方程为

\[
y(k)=2y(k-1)+3y(k-2)+f(k-1)
\]

判断该系统的稳定性。

## 解题过程

因果 LTI 系统

\[
y[k]=2y[k-1]+3y[k-2]+f[k-1]
\]

 是否稳定？

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　零初态取 Z 变换，把反馈项移到左侧并同乘 \(z^2\)，得 \(H=z/[(z-3)(z+1)]\)。

**第 3 步**　两个极点都未被分子消去。

**第 4 步**　因果性让收敛域落在最外极点之外。

## 作答

\(|z|>3\) 不含单位圆，系统不稳定。即使只看极点 3，它也会产生随时间增长的响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-08/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-10/)
