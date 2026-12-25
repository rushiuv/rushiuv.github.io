{
  "title": "右边序列为何可能不因果",
  "description": "天津大学 2021 · 第一题第7小题(1) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第7小题(1)

已知系统的零极点图如图 3 所示，其冲激响应为右边序列，判断因果性和稳定性，并说明理由。

![题图](/images/signal819/diagrams/21-26.svg)

**本题各问**　**右边序列为何可能不因果**　·　[右边收敛域能否包含单位圆](/wiki/basics/signal-processing/paper-21-27/)

## 解题过程

**本问**　右边序列为何可能不因果

零点在正负半，极点在负一点五，右边冲激响应。判断因果性。

**第 1 步**　先看收敛域在极点的哪一侧。同一有理式的两种展开分别为

\[
\frac{1}{1-az^{-1}}=\sum_{n=0}^{\infty}a^nz^{-n},\quad |z|>|a|
\]

\[
\frac{1}{1-az^{-1}}=-\sum_{m=1}^{\infty}(z/a)^m,\quad |z|<|a|
\]

内域从一次正幂开始，首样值在负一拍。

**第 2 步**　忽略非零倍率，\(H=(z^2-1/4)/(z+3/2)\)。

**第 3 步**　多项式长除首项为 \(z\)，对应 \(\delta[n+1]\)，在负一拍已有响应。

## 作答

非因果。右边序列仅表示有有限起点，该起点可能早于零。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-25/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-27/)
