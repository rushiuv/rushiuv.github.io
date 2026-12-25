{
  "title": "二阶闭环的反馈增益范围",
  "description": "中南大学 2021 · 第五题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(3)

某因果 LTI 系统，如下图所示，其中子系统的系统函数为

\[
H_1(s)=\frac1{s^2+4s+3}
\]

求

（1）该子系统的单位冲激响应 \(h_1(t)\)。

（2）求该系统的微分方程。

（3）当常数 \(k\) 满足什么条件时，系统稳定。

![题图](/images/signal819/diagrams/31-13.svg)

**本题各问**　[因果前向通路的两个时间常数](/wiki/basics/signal-processing/paper-31-13/)　·　[负反馈如何改写微分方程](/wiki/basics/signal-processing/paper-31-14/)　·　**二阶闭环的反馈增益范围**

## 解题过程

**本问**　二阶闭环的反馈增益范围

因果系统闭环分母为 \(s^2+4s+3+k\)，实数 \(k\) 在什么范围内稳定？

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　二阶多项式的两个根和为负四，积为 \(3+k\)。

**第 3 步**　若是实根，积为正且和为负才会同在左半面。

**第 4 步**　若是共轭根，则实部为负二。

**第 5 步**

\[
k>-3
\]

## 作答

临界值负三使原点成为极点，不属于 BIBO 稳定。负反馈增益不必强制为正。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-14/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-16/)
