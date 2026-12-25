{
  "title": "二径系统的因果性、冲激响应与稳定性",
  "description": "北京工业大学 2021 · 822 信号与系统 · 分析计算证明题 · 第 21 题（10 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析计算证明题 · 第 21 题（10 分）

某二径系统如图 1 所示。输入为 \(x(t)\)，两支路各先延迟再乘衰减系数，最后相加。衰减系数为正，典型值小于 1，两个延迟均为正。

\[
y(t)=\alpha_1x(t-\tau_1)+\alpha_2x(t-\tau_2)
\]

（1）判断系统的因果性。

（2）求系统的冲激响应。

（3）证明系统是 BIBO 稳定的。

![图示](/images/signal819/papers/bjut-21.svg)

## 解题过程

**第 1 步**　（1）固定观察时刻 \(t_0\)。由于延迟均为正，有

\[
t_0-\tau_1<t_0,\qquad t_0-\tau_2<t_0
\]

两路输入都取自过去，未来输入不能改变当前输出，系统因果。

**第 2 步**　（2）将输入换成单位冲激。每路冲激位置向右移，面积乘以该路系数。

\[
h(t)=\alpha_1\delta(t-\tau_1)+\alpha_2\delta(t-\tau_2)
\]

**第 3 步**　（3）设任意有界输入的幅值不超过有限常数 \(M\)。平移不改变这个上界，利用三角不等式得

\[
|y(t)|\le\alpha_1|x(t-\tau_1)|+\alpha_2|x(t-\tau_2)|
\]

\[
\le(\alpha_1+\alpha_2)M<\infty
\]

## 作答

系统因果，冲激响应为两路延迟冲激的加权和，且 BIBO 稳定。证明只需系数有限，不要求各自小于 1。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-22/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-26/)
