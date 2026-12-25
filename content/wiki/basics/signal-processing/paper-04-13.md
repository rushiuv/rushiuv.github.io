{
  "title": "奇偶性如何消去积分",
  "description": "北京邮电大学 2021 · 第二题第3小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第3小题

已知 \(x(t)\) 为实值信号，则

\[
\int_{-\infty}^\infty[x(t)+x(-t)]\sin(\Omega_0t)dt=0
\]

## 解题过程

对实信号 \(x(t)\)，判断

\[
[x(t)+x(-t)]\sin(\Omega_0t)
\]

 在全实轴上的积分是否为零。

**第 1 步**　记 \(v(t)=x(t)+x(-t)\)，直接代入得 \(v(-t)=v(t)\)。把积分的负半段换元到正半段，正弦项变号，两部分逐项抵消。

**第 2 步**　括号内是偶分量的两倍，时间取反后两项交换，和不变。

**第 3 步**　正弦取反时变号，因此乘积 \(g\) 为奇函数。

**第 4 步**

\[
\int_{-T}^Tg(t)dt=0
\]

## 作答

在积分存在的条件下为真。若只知道对称截断结果，能保证的是主值为零，不能由实信号条件单独保证收敛。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-12/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-14/)
