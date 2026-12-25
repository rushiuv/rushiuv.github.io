{
  "title": "右边收敛域能否包含单位圆",
  "description": "天津大学 2021 · 第一题第7小题(2) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第7小题(2)

已知系统的零极点图如图 3 所示，其冲激响应为右边序列，判断因果性和稳定性，并说明理由。

![题图](/images/signal819/diagrams/21-26.svg)

**本题各问**　[右边序列为何可能不因果](/wiki/basics/signal-processing/paper-21-26/)　·　**右边收敛域能否包含单位圆**

## 解题过程

**本问**　右边收敛域能否包含单位圆

正负半为零点，负一点五为唯一极点，冲激响应为右边序列。判断 BIBO 稳定性。

**第 1 步**　先看收敛域在极点的哪一侧。同一有理式的两种展开分别为

\[
\frac{1}{1-az^{-1}}=\sum_{n=0}^{\infty}a^nz^{-n},\quad |z|>|a|
\]

\[
\frac{1}{1-az^{-1}}=-\sum_{m=1}^{\infty}(z/a)^m,\quad |z|<|a|
\]

内域从一次正幂开始，首样值在负一拍。

**第 2 步**　右边展开要求 \(|z|>1.5\)。

**第 3 步**　单位圆半径一，不在域内。

**第 4 步**　真实极点未被零点消去，右侧尾巴中有 \((-1.5)^n\) 的增长项。

## 作答

不稳定。有限拍提前项不改变无穷尾部造成的发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-26/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-28/)
