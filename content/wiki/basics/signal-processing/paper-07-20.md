{
  "title": "反馈增益的稳定区间",
  "description": "福州大学 2021 · 第七题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第2小题

系统框图如图所示，\(K\) 为常数。求解（1）系统函数。（2）\(K\) 取何值时系统稳定。（3）系统临界稳定状态下的冲激响应 \(h(t)\)。

![题图](/images/signal819/diagrams/07-19.svg)

**本题各问**　[负反馈闭环表达式](/wiki/basics/signal-processing/paper-07-19/)　·　**反馈增益的稳定区间**　·　[临界稳定的非衰减项](/wiki/basics/signal-processing/paper-07-21/)

## 解题过程

**本问**　反馈增益的稳定区间

因果负反馈系统前向 \(1/[(s+3)(s-2)]\)，反馈常数 \(K\)，求稳定范围。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　闭环特征多项式是 \(s^2+s+K-6\)。

**第 3 步**　两个根的和恒为负一，积为 \(K-6\)。

**第 4 步**　若为共轭根则实部为负二分之一，若为实根须保证同为负数。

**第 5 步**

\[
K>6
\]

## 作答

等号时有原点极点，冲激响应不绝对可积。小于六时积为负，必有一个增长模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-19/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-21/)
