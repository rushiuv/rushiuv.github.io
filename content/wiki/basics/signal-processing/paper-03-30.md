{
  "title": "两个积分器实现二阶系统",
  "description": "北京交通大学 2017 · 第三题第4小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第4小题(3)

已知某连续时间 LTI 系统的冲激响应

\[
h(t)=(3e^{-t}-2e^{-3t})u(t)
\]

（1）计算系统函数 \(H(s)\)，并判断系统是否因果、是否稳定。

（2）写出描述该系统的微分方程。

（3）画出其直接型模拟框图。

**本题各问**　[两个衰减项的极点与稳定性](/wiki/basics/signal-processing/paper-03-28/)　·　[由冲激响应还原微分方程](/wiki/basics/signal-processing/paper-03-29/)　·　**两个积分器实现二阶系统**

## 解题过程

**本问**　两个积分器实现二阶系统

为

\[
h(t)=(3e^{-t}-2e^{-3t})u(t)
\]

 构造直接型模拟框图。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　通分得分母 \(s^2+4s+3\)、分子 \(s+7\)。

**第 3 步**　将求和点输出 \(v\) 先后积分得到 \(p,q\)，有

\[
p'=v,q'=p
\]

**第 4 步**　在输入求和点接入两个负反馈，在输出接入两个正前馈。

**第 5 步**

\[
v=x-4p-3q,\quad y=p+7q.
\]

![两个积分器实现二阶系统](/images/signal819/papers/paper-03-30.svg)

## 作答

以 \(p=sQ\) 的变换关系代回，可得 \(Q/X=1/(s^2+4s+3)\)，两个积分器同时服务于分子与分母。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-29/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-31/)
