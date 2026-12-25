{
  "title": "稳定条件如何选定双边响应",
  "description": "北京邮电大学 2021 · 第一题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第7小题

已知连续时间稳定系统的系统函数为

\[
H(s)=\frac{3s-1}{s^2+s-6}
\]

该系统的单位冲激响应为＿＿。

## 解题过程

已知稳定连续系统

\[
H(s)=(3s-1)/(s^2+s-6)
\]

求冲激响应。

**第 1 步**　先因式分解并求留数。

\[
H(s)=\frac{3s-1}{(s+3)(s-2)}=\frac2{s+3}+\frac1{s-2}
\]

为了让两边响应分别在各自的无穷远端衰减，负实极点取右边支撑，正实极点取左边支撑。

**第 2 步**　分母分解后得到 \(2/(s+3)+1/(s-2)\)。

**第 3 步**　稳定要求收敛域包含虚轴，只能选 \(-3<\Re s<2\)。

**第 4 步**　左极点对应右边衰减，右极点必须对应左边衰减，左边积分还会引入负号。

**第 5 步**

\[
h(t)=2e^{-3t}u(t)-e^{2t}u(-t)
\]

![稳定条件如何选定双边响应](/images/signal819/papers/paper-04-07.svg)

## 作答

两端都趋零且绝对可积。若把两项都写成右边信号，第二项将指数增长，违反稳定条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-06/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-08/)
